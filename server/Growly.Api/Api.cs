using System.Globalization;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text.Json;
using System.Text.RegularExpressions;
using Dapper;
using Microsoft.Data.SqlClient;

namespace Growly.Api;

public static class Api
{
    private static readonly Regex IdRx = new("^[A-Za-z0-9_-]{1,40}$", RegexOptions.Compiled);
    private static readonly Regex EmailRx = new(@"^[^@\s]+@[^@\s]+\.[^@\s]+$", RegexOptions.Compiled);
    private static readonly HashSet<string> Slots = new() { "breakfast", "snackam", "lunch", "snackpm", "dinner", "milk" };
    private static readonly HashSet<string> Reactions = new() { "liked", "curious", "neutral", "refused" };
    private static readonly HashSet<string> Allergies = new() { "none", "yes", "unknown" };

    private static string NewId() => Guid.NewGuid().ToString("N")[..12];
    private static bool ValidDate(string? s) =>
        DateTime.TryParseExact(s, "yyyy-MM-dd", CultureInfo.InvariantCulture, DateTimeStyles.None, out _);
    private static IResult Bad(string code) => Results.BadRequest(new { error = code });
    private static IResult Forbidden() => Results.StatusCode(StatusCodes.Status403Forbidden);

    public record InviteRow(string Id, string FamilyId, string? Email, string Role);
    public record AccRow(string Id, string Email, string Name, byte[] PwHash, byte[] PwSalt, string FamilyId, string Role);

    private static async Task<bool> OwnsChild(SqlConnection c, string fid, string cid, SqlTransaction? tx = null) =>
        await c.ExecuteScalarAsync<int>("SELECT COUNT(1) FROM dbo.Children WHERE Id=@cid AND FamilyId=@fid",
                                        new { cid, fid }, tx) > 0;

    public static void MapApi(this RouteGroupBuilder g)
    {
        g.MapGet("/health", () => Results.Ok(new { ok = true }));

        // ===================== auth =====================
        g.MapPost("/auth/register", async (RegisterReq r, Db db, Auth auth) =>
        {
            var email = (r.Email ?? "").Trim().ToLowerInvariant();
            var name = (r.Name ?? "").Trim();
            if (email.Length > 256 || !EmailRx.IsMatch(email)) return Bad("invalid_email");
            if (name.Length is < 1 or > 100) return Bad("invalid_name");
            if ((r.Password ?? "").Length < 8) return Bad("weak_password");

            await using var c = await db.OpenAsync();
            await using var tx = (SqlTransaction)await c.BeginTransactionAsync();

            if (await c.ExecuteScalarAsync<int>("SELECT COUNT(1) FROM dbo.Accounts WHERE Email=@email", new { email }, tx) > 0)
                return Results.Conflict(new { error = "email_taken" });

            string fid, role = "parent";
            if (!string.IsNullOrWhiteSpace(r.InviteToken))
            {
                var inv = await c.QuerySingleOrDefaultAsync<InviteRow>(
                    @"SELECT Id, FamilyId, Email, Role FROM dbo.Invites
                      WHERE Token=@t AND UsedAt IS NULL AND ExpiresOn >= CAST(SYSUTCDATETIME() AS date)",
                    new { t = r.InviteToken.Trim() }, tx);
                if (inv is null) return Bad("invalid_invite");
                if (!string.IsNullOrWhiteSpace(inv.Email) && !string.Equals(inv.Email.Trim(), email, StringComparison.OrdinalIgnoreCase))
                    return Bad("invite_email_mismatch");
                fid = inv.FamilyId; role = inv.Role;
                await c.ExecuteAsync("UPDATE dbo.Invites SET UsedAt=SYSUTCDATETIME() WHERE Id=@id", new { id = inv.Id }, tx);
            }
            else
            {
                var cname = (r.ChildName ?? "").Trim();
                if (cname.Length is < 1 or > 100) return Bad("invalid_child_name");
                if (!ValidDate(r.Dob)) return Bad("invalid_dob");
                if (r.Sex is not null and not ("male" or "female")) return Bad("invalid_sex");
                var kg = r.WeightKg ?? 8m;
                if (kg <= 0 || kg >= 60) return Bad("invalid_weight");

                fid = NewId();
                await c.ExecuteAsync("INSERT dbo.Families(Id) VALUES (@fid)", new { fid }, tx);
                var cid = NewId();
                await c.ExecuteAsync("INSERT dbo.Children(Id,FamilyId,Name,Dob,Sex) VALUES (@cid,@fid,@cname,@dob,@sex)",
                    new { cid, fid, cname, dob = r.Dob, sex = r.Sex }, tx);
                await c.ExecuteAsync(
                    "INSERT dbo.Weights(Id,ChildId,[Date],Kg,CreatedBy) VALUES (@id,@cid,CAST(SYSUTCDATETIME() AS date),@kg,@by)",
                    new { id = NewId(), cid, kg, by = name }, tx);
            }

            var (hash, salt) = Auth.HashPassword(r.Password!);
            var aid = NewId();
            await c.ExecuteAsync(
                "INSERT dbo.Accounts(Id,Email,Name,PwHash,PwSalt,FamilyId,Role) VALUES (@aid,@email,@name,@hash,@salt,@fid,@role)",
                new { aid, email, name, hash, salt, fid, role }, tx);
            await tx.CommitAsync();

            var me = new MeDto(aid, email, name, role, fid, auth.IsAdmin(email));
            return Results.Ok(new AuthResp(auth.MakeToken(aid, email, name, role, fid), me));
        });

        g.MapPost("/auth/login", async (LoginReq r, Db db, Auth auth) =>
        {
            var email = (r.Email ?? "").Trim().ToLowerInvariant();
            await using var c = await db.OpenAsync();
            var a = await c.QuerySingleOrDefaultAsync<AccRow>(
                "SELECT Id,Email,Name,PwHash,PwSalt,FamilyId,Role FROM dbo.Accounts WHERE Email=@email", new { email });
            if (a is null) { Auth.HashPassword(r.Password ?? ""); return Results.Json(new { error = "bad_credentials" }, statusCode: 401); }
            if (!Auth.Verify(r.Password ?? "", a.PwHash, a.PwSalt)) return Results.Json(new { error = "bad_credentials" }, statusCode: 401);
            var me = new MeDto(a.Id, a.Email, a.Name, a.Role, a.FamilyId, auth.IsAdmin(a.Email));
            return Results.Ok(new AuthResp(auth.MakeToken(a.Id, a.Email, a.Name, a.Role, a.FamilyId), me));
        });

        var api = g.MapGroup("").RequireAuthorization();

        api.MapGet("/me", (ClaimsPrincipal u) =>
        {
            var m = Me.From(u);
            return Results.Ok(new MeDto(m.Id, m.Email, m.Name, m.Role, m.FamilyId, m.Admin));
        });

        // Account deletion (required by Apple for apps with sign-up). Removes the family's data if no members remain.
        api.MapDelete("/me", async (ClaimsPrincipal u, Db db) =>
        {
            var m = Me.From(u);
            await using var c = await db.OpenAsync();
            await using var tx = (SqlTransaction)await c.BeginTransactionAsync();
            await c.ExecuteAsync("DELETE dbo.Accounts WHERE Id=@id", new { id = m.Id }, tx);
            var left = await c.ExecuteScalarAsync<int>("SELECT COUNT(1) FROM dbo.Accounts WHERE FamilyId=@f", new { f = m.FamilyId }, tx);
            if (left == 0)
            {
                await c.ExecuteAsync("DELETE dbo.Children WHERE FamilyId=@f", new { f = m.FamilyId }, tx);   // cascades weights/meals/tastes
                await c.ExecuteAsync("DELETE dbo.Invites WHERE FamilyId=@f", new { f = m.FamilyId }, tx);
                await c.ExecuteAsync("DELETE dbo.Families WHERE Id=@f", new { f = m.FamilyId }, tx);
            }
            await tx.CommitAsync();
            return Results.NoContent();
        });

        // ===================== family =====================
        api.MapGet("/family", async (ClaimsPrincipal u, Db db) =>
        {
            var m = Me.From(u);
            await using var c = await db.OpenAsync();
            var members = await c.QueryAsync<MemberDto>("SELECT Id,Name,Email,Role FROM dbo.Accounts WHERE FamilyId=@f ORDER BY CreatedAt", new { f = m.FamilyId });
            var invites = m.CanWrite
                ? await c.QueryAsync<InviteDto>(
                    @"SELECT Id,Email,Role,Token,CONVERT(char(10),ExpiresOn,23) AS ExpiresOn FROM dbo.Invites
                      WHERE FamilyId=@f AND UsedAt IS NULL AND ExpiresOn >= CAST(SYSUTCDATETIME() AS date)", new { f = m.FamilyId })
                : Enumerable.Empty<InviteDto>();
            return Results.Ok(new { members, invites });
        });

        api.MapPost("/invites", async (InviteReq r, ClaimsPrincipal u, Db db) =>
        {
            var m = Me.From(u);
            if (!m.CanWrite) return Forbidden();
            if (r.Role is not ("parent" or "caregiver")) return Bad("invalid_role");
            var email = string.IsNullOrWhiteSpace(r.Email) ? null : r.Email.Trim().ToLowerInvariant();
            if (email is not null && !EmailRx.IsMatch(email)) return Bad("invalid_email");
            var token = Convert.ToHexString(RandomNumberGenerator.GetBytes(8));
            var id = NewId();
            var exp = DateTime.UtcNow.AddDays(7).ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);
            await using var c = await db.OpenAsync();
            await c.ExecuteAsync("INSERT dbo.Invites(Id,FamilyId,Email,Role,Token,ExpiresOn) VALUES (@id,@f,@email,@role,@token,@exp)",
                new { id, f = m.FamilyId, email, role = r.Role, token, exp });
            return Results.Ok(new InviteDto(id, email, r.Role, token, exp));
        });

        api.MapDelete("/members/{id}", async (string id, ClaimsPrincipal u, Db db) =>
        {
            var m = Me.From(u);
            if (!m.CanWrite) return Forbidden();
            if (id == m.Id) return Bad("cannot_remove_self");
            await using var c = await db.OpenAsync();
            var n = await c.ExecuteAsync("DELETE dbo.Accounts WHERE Id=@id AND FamilyId=@f", new { id, f = m.FamilyId });
            return n > 0 ? Results.NoContent() : Results.NotFound();
        });

        // ===================== children & weights =====================
        api.MapGet("/children", async (ClaimsPrincipal u, Db db) =>
        {
            var m = Me.From(u);
            await using var c = await db.OpenAsync();
            var rows = (await c.QueryAsync<(string Id, string Name, string Dob, string? Sex, string? CustomJson)>(
                "SELECT Id,Name,CONVERT(char(10),Dob,23),Sex,CustomJson FROM dbo.Children WHERE FamilyId=@f ORDER BY Name",
                new { f = m.FamilyId })).ToList();
            var ws = rows.Count == 0 ? new List<(string ChildId, WeightDto W)>() :
                (await c.QueryAsync<WeightDto, string, (string ChildId, WeightDto W)>(
                    @"SELECT Id,CONVERT(char(10),[Date],23) AS [Date],[Time],Kg,CreatedBy AS [By], ChildId
                      FROM dbo.Weights WHERE ChildId IN @ids ORDER BY [Date],[Time]",
                    (w, cid) => (cid, w), new { ids = rows.Select(r => r.Id).ToList() }, splitOn: "ChildId")).ToList();
            var list = rows.Select(r => new ChildDto
            {
                Id = r.Id, Name = r.Name, Dob = r.Dob, Sex = r.Sex,
                Custom = r.CustomJson is null ? null : JsonSerializer.Deserialize<JsonElement>(r.CustomJson),
                Weights = ws.Where(x => x.ChildId == r.Id).Select(x => x.W).ToList()
            });
            return Results.Ok(list);
        });

        api.MapPost("/children", async (ChildReq r, ClaimsPrincipal u, Db db) =>
        {
            var m = Me.From(u);
            if (!m.CanWrite) return Forbidden();
            var name = (r.Name ?? "").Trim();
            if (name.Length is < 1 or > 100) return Bad("invalid_name");
            if (!ValidDate(r.Dob)) return Bad("invalid_dob");
            if (r.Sex is not null and not ("male" or "female")) return Bad("invalid_sex");
            var kg = r.WeightKg ?? 8m;
            if (kg <= 0 || kg >= 60) return Bad("invalid_weight");
            var cid = NewId();
            await using var c = await db.OpenAsync();
            await using var tx = (SqlTransaction)await c.BeginTransactionAsync();
            await c.ExecuteAsync("INSERT dbo.Children(Id,FamilyId,Name,Dob,Sex,CustomJson) VALUES (@cid,@f,@name,@dob,@sex,@cj)",
                new { cid, f = m.FamilyId, name, dob = r.Dob, sex = r.Sex, cj = r.Custom?.GetRawText() }, tx);
            await c.ExecuteAsync("INSERT dbo.Weights(Id,ChildId,[Date],Kg,CreatedBy) VALUES (@id,@cid,CAST(SYSUTCDATETIME() AS date),@kg,@by)",
                new { id = NewId(), cid, kg, by = m.Name }, tx);
            await tx.CommitAsync();
            return Results.Ok(new { id = cid });
        });

        api.MapPut("/children/{cid}", async (string cid, ChildReq r, ClaimsPrincipal u, Db db) =>
        {
            var m = Me.From(u);
            if (!m.CanWrite) return Forbidden();
            var name = (r.Name ?? "").Trim();
            if (name.Length is < 1 or > 100) return Bad("invalid_name");
            if (!ValidDate(r.Dob)) return Bad("invalid_dob");
            if (r.Sex is not null and not ("male" or "female")) return Bad("invalid_sex");
            await using var c = await db.OpenAsync();
            var n = await c.ExecuteAsync("UPDATE dbo.Children SET Name=@name,Dob=@dob,Sex=@sex,CustomJson=@cj WHERE Id=@cid AND FamilyId=@f",
                new { cid, f = m.FamilyId, name, dob = r.Dob, sex = r.Sex, cj = r.Custom?.GetRawText() });
            return n > 0 ? Results.NoContent() : Results.NotFound();
        });

        api.MapDelete("/children/{cid}", async (string cid, ClaimsPrincipal u, Db db) =>
        {
            var m = Me.From(u);
            if (!m.CanWrite) return Forbidden();
            await using var c = await db.OpenAsync();
            var n = await c.ExecuteAsync("DELETE dbo.Children WHERE Id=@cid AND FamilyId=@f", new { cid, f = m.FamilyId });
            return n > 0 ? Results.NoContent() : Results.NotFound();
        });

        api.MapPost("/children/{cid}/weights", async (string cid, WeightReq r, ClaimsPrincipal u, Db db) =>
        {
            var m = Me.From(u);
            if (!m.CanWrite) return Forbidden();
            if (!ValidDate(r.Date)) return Bad("invalid_date");
            if (r.Kg <= 0 || r.Kg >= 60) return Bad("invalid_weight");
            if (r.Time is not null && !Regex.IsMatch(r.Time, @"^\d{2}:\d{2}$")) return Bad("invalid_time");
            await using var c = await db.OpenAsync();
            if (!await OwnsChild(c, m.FamilyId, cid)) return Results.NotFound();
            var id = NewId();
            await c.ExecuteAsync("INSERT dbo.Weights(Id,ChildId,[Date],[Time],Kg,CreatedBy) VALUES (@id,@cid,@d,@t,@kg,@by)",
                new { id, cid, d = r.Date, t = r.Time, kg = r.Kg, by = m.Name });
            return Results.Ok(new { id });
        });

        api.MapDelete("/children/{cid}/weights/{wid}", async (string cid, string wid, ClaimsPrincipal u, Db db) =>
        {
            var m = Me.From(u);
            if (!m.CanWrite) return Forbidden();
            await using var c = await db.OpenAsync();
            if (!await OwnsChild(c, m.FamilyId, cid)) return Results.NotFound();
            var n = await c.ExecuteAsync("DELETE dbo.Weights WHERE Id=@wid AND ChildId=@cid", new { wid, cid });
            return n > 0 ? Results.NoContent() : Results.NotFound();
        });

        // ===================== meals =====================
        api.MapGet("/children/{cid}/meals", async (string cid, string? from, string? to, ClaimsPrincipal u, Db db) =>
        {
            var m = Me.From(u);
            var f = ValidDate(from) ? from! : DateTime.UtcNow.AddDays(-90).ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);
            var t = ValidDate(to) ? to! : DateTime.UtcNow.AddDays(1).ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);
            await using var c = await db.OpenAsync();
            if (!await OwnsChild(c, m.FamilyId, cid)) return Results.NotFound();
            var meals = (await c.QueryAsync<MealDto>(
                @"SELECT Id,CONVERT(char(10),[Date],23) AS [Date],Slot,Mode,Batch,Eaten,CreatedBy AS [By],UpdatedBy AS Upd
                  FROM dbo.Meals WHERE ChildId=@cid AND [Date] BETWEEN @f AND @t ORDER BY [Date],Slot", new { cid, f, t })).ToList();
            if (meals.Count > 0)
            {
                var items = await c.QueryAsync<(string MealId, string Pid, decimal? G)>(
                    "SELECT MealId,ProductId,Grams FROM dbo.MealItems WHERE MealId IN @ids ORDER BY SortOrder",
                    new { ids = meals.Select(x => x.Id).ToList() });
                var by = items.GroupBy(i => i.MealId).ToDictionary(x => x.Key, x => x.Select(i => new MealItemDto(i.Pid, i.G)).ToList());
                foreach (var ml in meals) if (by.TryGetValue(ml.Id, out var li)) ml.Items = li;
            }
            return Results.Ok(meals);
        });

        api.MapPut("/children/{cid}/meals/{mid}", async (string cid, string mid, MealReq r, ClaimsPrincipal u, Db db) =>
        {
            var m = Me.From(u);
            if (!m.CanWrite) return Forbidden();
            if (!IdRx.IsMatch(mid)) return Bad("invalid_id");
            if (!ValidDate(r.Date)) return Bad("invalid_date");
            if (!Slots.Contains(r.Slot ?? "")) return Bad("invalid_slot");
            var mode = r.Mode ?? "weighed";
            if (mode is not ("weighed" or "puree")) return Bad("invalid_mode");
            var items = r.Items ?? new();
            if (items.Count > 40 || items.Any(i => string.IsNullOrWhiteSpace(i.Pid) || i.Pid.Length > 60 || (i.G is < 0 or > 5000)))
                return Bad("invalid_items");
            if (r.Batch is < 0 or > 10000 || r.Eaten is < 0 or > 10000) return Bad("invalid_amount");

            await using var c = await db.OpenAsync();
            if (!await OwnsChild(c, m.FamilyId, cid)) return Results.NotFound();
            await using var tx = (SqlTransaction)await c.BeginTransactionAsync();
            var owner = await c.ExecuteScalarAsync<string?>("SELECT ChildId FROM dbo.Meals WHERE Id=@mid", new { mid }, tx);
            if (owner is not null && owner != cid) return Results.NotFound();   // id belongs to someone else's child
            if (owner is null)
                await c.ExecuteAsync(
                    @"INSERT dbo.Meals(Id,ChildId,[Date],Slot,Mode,Batch,Eaten,CreatedBy,UpdatedBy)
                      VALUES (@mid,@cid,@d,@slot,@mode,@batch,@eaten,@by,@by)",
                    new { mid, cid, d = r.Date, slot = r.Slot, mode, batch = r.Batch, eaten = r.Eaten, by = m.Name }, tx);
            else
            {
                await c.ExecuteAsync(
                    "UPDATE dbo.Meals SET [Date]=@d,Slot=@slot,Mode=@mode,Batch=@batch,Eaten=@eaten,UpdatedBy=@by WHERE Id=@mid",
                    new { mid, d = r.Date, slot = r.Slot, mode, batch = r.Batch, eaten = r.Eaten, by = m.Name }, tx);
                await c.ExecuteAsync("DELETE dbo.MealItems WHERE MealId=@mid", new { mid }, tx);
            }
            for (var i = 0; i < items.Count; i++)
                await c.ExecuteAsync("INSERT dbo.MealItems(MealId,ProductId,Grams,SortOrder) VALUES (@mid,@pid,@g,@i)",
                    new { mid, pid = items[i].Pid, g = items[i].G, i }, tx);
            await tx.CommitAsync();
            return Results.NoContent();
        });

        api.MapDelete("/children/{cid}/meals/{mid}", async (string cid, string mid, ClaimsPrincipal u, Db db) =>
        {
            var m = Me.From(u);
            if (!m.CanWrite) return Forbidden();
            await using var c = await db.OpenAsync();
            if (!await OwnsChild(c, m.FamilyId, cid)) return Results.NotFound();
            var n = await c.ExecuteAsync("DELETE dbo.Meals WHERE Id=@mid AND ChildId=@cid", new { mid, cid });
            return n > 0 ? Results.NoContent() : Results.NotFound();
        });

        // ===================== first tastes =====================
        api.MapGet("/children/{cid}/tastes", async (string cid, ClaimsPrincipal u, Db db) =>
        {
            var m = Me.From(u);
            await using var c = await db.OpenAsync();
            if (!await OwnsChild(c, m.FamilyId, cid)) return Results.NotFound();
            var tastes = (await c.QueryAsync<TasteDto>(
                @"SELECT Id,ProductId AS Pid,CONVERT(char(10),[Date],23) AS [Date],Texture,Reaction,Allergy,Notes,CreatedBy AS [By],UpdatedBy AS Upd
                  FROM dbo.Tastes WHERE ChildId=@cid ORDER BY [Date] DESC", new { cid })).ToList();
            if (tastes.Count > 0)
            {
                var sy = await c.QueryAsync<(string TasteId, string Symptom)>(
                    "SELECT TasteId,Symptom FROM dbo.TasteSymptoms WHERE TasteId IN @ids", new { ids = tastes.Select(x => x.Id).ToList() });
                var by = sy.GroupBy(x => x.TasteId).ToDictionary(x => x.Key, x => x.Select(s => s.Symptom).ToList());
                foreach (var t in tastes) if (by.TryGetValue(t.Id, out var li)) t.Symptoms = li;
            }
            return Results.Ok(tastes);
        });

        api.MapPut("/children/{cid}/tastes/{tid}", async (string cid, string tid, TasteReq r, ClaimsPrincipal u, Db db) =>
        {
            var m = Me.From(u);
            if (!m.CanWrite) return Forbidden();
            if (!IdRx.IsMatch(tid)) return Bad("invalid_id");
            if (!ValidDate(r.Date)) return Bad("invalid_date");
            if (string.IsNullOrWhiteSpace(r.Pid) || r.Pid.Length > 60) return Bad("invalid_product");
            if (string.IsNullOrWhiteSpace(r.Texture) || r.Texture.Length > 12) return Bad("invalid_texture");
            if (!Reactions.Contains(r.Reaction ?? "")) return Bad("invalid_reaction");
            var allergy = r.Allergy ?? "unknown";
            if (!Allergies.Contains(allergy)) return Bad("invalid_allergy");
            if ((r.Notes?.Length ?? 0) > 1000) return Bad("notes_too_long");
            var symptoms = (r.Symptoms ?? new()).Distinct().ToList();
            if (symptoms.Count > 20 || symptoms.Any(s => !Regex.IsMatch(s, "^[a-z_]{1,24}$"))) return Bad("invalid_symptoms");

            await using var c = await db.OpenAsync();
            if (!await OwnsChild(c, m.FamilyId, cid)) return Results.NotFound();
            await using var tx = (SqlTransaction)await c.BeginTransactionAsync();
            var owner = await c.ExecuteScalarAsync<string?>("SELECT ChildId FROM dbo.Tastes WHERE Id=@tid", new { tid }, tx);
            if (owner is not null && owner != cid) return Results.NotFound();
            if (owner is null)
                await c.ExecuteAsync(
                    @"INSERT dbo.Tastes(Id,ChildId,ProductId,[Date],Texture,Reaction,Allergy,Notes,CreatedBy,UpdatedBy)
                      VALUES (@tid,@cid,@pid,@d,@tex,@rea,@al,@notes,@by,@by)",
                    new { tid, cid, pid = r.Pid, d = r.Date, tex = r.Texture, rea = r.Reaction, al = allergy, notes = r.Notes, by = m.Name }, tx);
            else
            {
                await c.ExecuteAsync(
                    @"UPDATE dbo.Tastes SET ProductId=@pid,[Date]=@d,Texture=@tex,Reaction=@rea,Allergy=@al,Notes=@notes,UpdatedBy=@by WHERE Id=@tid",
                    new { tid, pid = r.Pid, d = r.Date, tex = r.Texture, rea = r.Reaction, al = allergy, notes = r.Notes, by = m.Name }, tx);
                await c.ExecuteAsync("DELETE dbo.TasteSymptoms WHERE TasteId=@tid", new { tid }, tx);
            }
            foreach (var s in symptoms)
                await c.ExecuteAsync("INSERT dbo.TasteSymptoms(TasteId,Symptom) VALUES (@tid,@s)", new { tid, s }, tx);
            await tx.CommitAsync();
            return Results.NoContent();
        });

        api.MapDelete("/children/{cid}/tastes/{tid}", async (string cid, string tid, ClaimsPrincipal u, Db db) =>
        {
            var m = Me.From(u);
            if (!m.CanWrite) return Forbidden();
            await using var c = await db.OpenAsync();
            if (!await OwnsChild(c, m.FamilyId, cid)) return Results.NotFound();
            var n = await c.ExecuteAsync("DELETE dbo.Tastes WHERE Id=@tid AND ChildId=@cid", new { tid, cid });
            return n > 0 ? Results.NoContent() : Results.NotFound();
        });

        // ===================== catalog (read: any user, write: admin) =====================
        api.MapGet("/catalog", async (Db db) =>
        {
            await using var c = await db.OpenAsync();
            var prows = await c.QueryAsync<(string Id, string Kind, string? Cat, string? NameKa, string? NameEn, string? Photo, string? Nut, string? Meta)>(
                "SELECT Id,Kind,Cat,NameKa,NameEn,Photo,NutrientsJson,MetaJson FROM dbo.Products");
            var products = prows.Select(p => new ProductDto
            {
                Id = p.Id, Kind = p.Kind, Cat = p.Cat, NameKa = p.NameKa, NameEn = p.NameEn, Photo = p.Photo,
                Nutrients = p.Nut is null ? null : JsonSerializer.Deserialize<JsonElement>(p.Nut),
                Meta = p.Meta is null ? null : JsonSerializer.Deserialize<JsonElement>(p.Meta)
            }).ToList();
            var recipes = (await c.QueryAsync<RecipeDto>(
                "SELECT Id,NameKa,NameEn,MinAge,StepsKa,StepsEn,NoteKa,NoteEn,Photo FROM dbo.Recipes ORDER BY NameKa")).ToList();
            if (recipes.Count > 0)
            {
                var its = await c.QueryAsync<(string RecipeId, string Pid, decimal G)>(
                    "SELECT RecipeId,ProductId,Grams FROM dbo.RecipeItems WHERE RecipeId IN @ids ORDER BY SortOrder",
                    new { ids = recipes.Select(x => x.Id).ToList() });
                var by = its.GroupBy(i => i.RecipeId).ToDictionary(x => x.Key, x => x.Select(i => new RecipeItemDto(i.Pid, i.G)).ToList());
                foreach (var r in recipes) if (by.TryGetValue(r.Id, out var li)) r.Items = li;
            }
            return Results.Ok(new { products, recipes });
        });

        api.MapPut("/admin/products/{id}", async (string id, ProductReq r, ClaimsPrincipal u, Db db) =>
        {
            if (!Me.From(u).Admin) return Forbidden();
            if (!Regex.IsMatch(id, "^[A-Za-z0-9_-]{1,60}$")) return Bad("invalid_id");
            if (r.Kind is not ("added" or "override" or "deleted")) return Bad("invalid_kind");
            var p = new { id, kind = r.Kind, cat = r.Cat, ka = r.NameKa, en = r.NameEn, photo = r.Photo,
                          nut = r.Nutrients?.GetRawText(), meta = r.Meta?.GetRawText() };
            await using var c = await db.OpenAsync();
            var n = await c.ExecuteAsync(
                @"UPDATE dbo.Products SET Kind=@kind,Cat=@cat,NameKa=@ka,NameEn=@en,Photo=@photo,NutrientsJson=@nut,MetaJson=@meta,UpdatedAt=SYSUTCDATETIME() WHERE Id=@id", p);
            if (n == 0)
                await c.ExecuteAsync(
                    "INSERT dbo.Products(Id,Kind,Cat,NameKa,NameEn,Photo,NutrientsJson,MetaJson) VALUES (@id,@kind,@cat,@ka,@en,@photo,@nut,@meta)", p);
            return Results.NoContent();
        });

        api.MapDelete("/admin/products/{id}", async (string id, ClaimsPrincipal u, Db db) =>
        {
            if (!Me.From(u).Admin) return Forbidden();
            await using var c = await db.OpenAsync();
            await c.ExecuteAsync("DELETE dbo.Products WHERE Id=@id", new { id });   // removes an override/added item (resets to built-in)
            return Results.NoContent();
        });

        api.MapPut("/admin/recipes/{id}", async (string id, RecipeReq r, ClaimsPrincipal u, Db db) =>
        {
            if (!Me.From(u).Admin) return Forbidden();
            if (!IdRx.IsMatch(id)) return Bad("invalid_id");
            if (string.IsNullOrWhiteSpace(r.NameKa) || r.NameKa.Length > 200) return Bad("invalid_name");
            if (r.MinAge is < 0 or > 36) return Bad("invalid_age");
            var items = r.Items ?? new();
            if (items.Count > 40 || items.Any(i => string.IsNullOrWhiteSpace(i.Pid) || i.Pid.Length > 60 || i.G is <= 0 or > 5000))
                return Bad("invalid_items");
            await using var c = await db.OpenAsync();
            await using var tx = (SqlTransaction)await c.BeginTransactionAsync();
            var p = new { id, ka = r.NameKa.Trim(), en = r.NameEn, age = r.MinAge, sk = r.StepsKa, se = r.StepsEn, nk = r.NoteKa, ne = r.NoteEn, photo = r.Photo };
            var n = await c.ExecuteAsync(
                "UPDATE dbo.Recipes SET NameKa=@ka,NameEn=@en,MinAge=@age,StepsKa=@sk,StepsEn=@se,NoteKa=@nk,NoteEn=@ne,Photo=@photo WHERE Id=@id", p, tx);
            if (n == 0)
                await c.ExecuteAsync(
                    "INSERT dbo.Recipes(Id,NameKa,NameEn,MinAge,StepsKa,StepsEn,NoteKa,NoteEn,Photo) VALUES (@id,@ka,@en,@age,@sk,@se,@nk,@ne,@photo)", p, tx);
            else await c.ExecuteAsync("DELETE dbo.RecipeItems WHERE RecipeId=@id", new { id }, tx);
            for (var i = 0; i < items.Count; i++)
                await c.ExecuteAsync("INSERT dbo.RecipeItems(RecipeId,ProductId,Grams,SortOrder) VALUES (@id,@pid,@g,@i)",
                    new { id, pid = items[i].Pid, g = items[i].G, i }, tx);
            await tx.CommitAsync();
            return Results.NoContent();
        });

        api.MapDelete("/admin/recipes/{id}", async (string id, ClaimsPrincipal u, Db db) =>
        {
            if (!Me.From(u).Admin) return Forbidden();
            await using var c = await db.OpenAsync();
            await c.ExecuteAsync("DELETE dbo.Recipes WHERE Id=@id", new { id });
            return Results.NoContent();
        });
    }
}
