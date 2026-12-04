using System.Text.Json;

namespace Growly.Api;

// ---- auth ----
public record RegisterReq(string Email, string Name, string Password, string? InviteToken,
                          string? ChildName, string? Dob, string? Sex, decimal? WeightKg);
public record LoginReq(string Email, string Password);
public record MeDto(string Id, string Email, string Name, string Role, string FamilyId, bool Admin);
public record AuthResp(string Token, MeDto Me);

// ---- family ----
public record MemberDto(string Id, string Name, string Email, string Role);
public record InviteReq(string? Email, string Role);
public record InviteDto(string Id, string? Email, string Role, string Token, string ExpiresOn);

// ---- children ----
public record ChildReq(string Name, string Dob, string? Sex, JsonElement? Custom, decimal? WeightKg);
public record WeightReq(string? Id, string Date, string? Time, decimal Kg);
public class WeightDto { public string Id { get; set; } = ""; public string Date { get; set; } = ""; public string? Time { get; set; } public decimal Kg { get; set; } public string? By { get; set; } }
public class ChildDto
{
    public string Id { get; set; } = ""; public string Name { get; set; } = ""; public string Dob { get; set; } = "";
    public string? Sex { get; set; } public JsonElement? Custom { get; set; } public List<WeightDto> Weights { get; set; } = new();
}

// ---- meals (send grams as number or null; null = quantity unknown) ----
public record MealItemDto(string Pid, decimal? G);
public record MealReq(string Date, string Slot, string? Mode, decimal? Batch, decimal? Eaten, List<MealItemDto> Items);
public class MealDto
{
    public string Id { get; set; } = ""; public string Date { get; set; } = ""; public string Slot { get; set; } = "";
    public string Mode { get; set; } = "weighed"; public decimal? Batch { get; set; } public decimal? Eaten { get; set; }
    public string? By { get; set; } public string? Upd { get; set; } public List<MealItemDto> Items { get; set; } = new();
}

// ---- first tastes ----
public record TasteReq(string Pid, string Date, string Texture, string Reaction, string? Allergy, List<string>? Symptoms, string? Notes);
public class TasteDto
{
    public string Id { get; set; } = ""; public string Pid { get; set; } = ""; public string Date { get; set; } = "";
    public string Texture { get; set; } = ""; public string Reaction { get; set; } = ""; public string Allergy { get; set; } = "unknown";
    public string? Notes { get; set; } public string? By { get; set; } public string? Upd { get; set; }
    public List<string> Symptoms { get; set; } = new();
}

// ---- catalog (admin) ----
public record ProductReq(string Kind, string? Cat, string? NameKa, string? NameEn, string? Photo, JsonElement? Nutrients, JsonElement? Meta);
public class ProductDto
{
    public string Id { get; set; } = ""; public string Kind { get; set; } = ""; public string? Cat { get; set; }
    public string? NameKa { get; set; } public string? NameEn { get; set; } public string? Photo { get; set; }
    public JsonElement? Nutrients { get; set; } public JsonElement? Meta { get; set; }
}
public record RecipeItemDto(string Pid, decimal G);
public record RecipeReq(string NameKa, string? NameEn, int MinAge, string? StepsKa, string? StepsEn, string? NoteKa, string? NoteEn, string? Photo, List<RecipeItemDto> Items);
public class RecipeDto
{
    public string Id { get; set; } = ""; public string NameKa { get; set; } = ""; public string? NameEn { get; set; }
    public int MinAge { get; set; } public string? StepsKa { get; set; } public string? StepsEn { get; set; }
    public string? NoteKa { get; set; } public string? NoteEn { get; set; } public string? Photo { get; set; }
    public List<RecipeItemDto> Items { get; set; } = new();
}
