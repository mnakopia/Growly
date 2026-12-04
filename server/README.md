# Growly API (ASP.NET Core 8 + MS SQL Server)

> **Status:** written but **not yet compiled or run** (no .NET SDK was available where it was written).
> Expect to fix small compile errors on the first `dotnet build`. The frontend (`../index.html`) does not call
> this API yet - it still stores data in the browser's localStorage.

## Run
1. Create an empty database `Growly` on SQL Server (2019+; Express works) and run `Growly.Api/Db/schema.sql`.
2. Edit `Growly.Api/appsettings.json`: `ConnectionStrings:Default`, a long random `Jwt:Key` (32+ chars), `AdminEmail`, `Cors:Origins`.
   Keep real secrets out of git (use `dotnet user-secrets` or environment variables, e.g. `Jwt__Key`).
3. `cd Growly.Api && dotnet run`

## Endpoints (`/api`, JWT bearer unless noted)
| Method | Path | Notes |
|---|---|---|
| POST | `/auth/register` | public; new family (needs childName, dob) or join with `inviteToken` |
| POST | `/auth/login` | public |
| GET / DELETE | `/me` | DELETE removes the account (and the family's data if nobody is left) |
| GET | `/family` | members + open invites |
| POST | `/invites`, DELETE `/members/{id}` | parents only |
| GET/POST | `/children`, PUT/DELETE `/children/{cid}` | |
| POST/DELETE | `/children/{cid}/weights[/{wid}]` | |
| GET | `/children/{cid}/meals?from=&to=` | PUT/DELETE `/children/{cid}/meals/{mid}` (upsert with items) |
| GET | `/children/{cid}/tastes` | PUT/DELETE `/children/{cid}/tastes/{tid}` |
| GET | `/catalog` | admin-managed products + recipes |
| PUT/DELETE | `/admin/products/{id}`, `/admin/recipes/{id}` | admin only (server checks `AdminEmail`) |

Rules mirrored from the prototype: roles are `parent` / `caregiver`; caregivers are read-only; every child/meal/taste is
scoped to the caller's family. Send grams as a number, or `null` when the quantity is unknown.

## Next steps
- Build and fix compile errors; add integration tests.
- Switch the frontend from localStorage to these endpoints (login -> store JWT -> fetch/save).
- Add rate limiting on `/auth/*`, HTTPS, and a privacy policy (children's data).
