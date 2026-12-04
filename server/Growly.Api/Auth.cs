using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using Microsoft.IdentityModel.Tokens;

namespace Growly.Api;

public sealed class Auth
{
    private const int Iterations = 150_000;           // same PBKDF2 settings as the browser prototype
    private readonly SymmetricSecurityKey _key;
    private readonly int _hours;
    public string AdminEmail { get; }

    public Auth(IConfiguration cfg)
    {
        var k = cfg["Jwt:Key"] ?? throw new InvalidOperationException("Jwt:Key is missing");
        if (k.Length < 32) throw new InvalidOperationException("Jwt:Key must be at least 32 characters");
        _key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(k));
        _hours = int.TryParse(cfg["Jwt:Hours"], out var h) ? h : 168;
        AdminEmail = (cfg["AdminEmail"] ?? "").Trim().ToLowerInvariant();
    }

    public static (byte[] Hash, byte[] Salt) HashPassword(string password)
    {
        var salt = RandomNumberGenerator.GetBytes(16);
        return (Rfc2898DeriveBytes.Pbkdf2(password, salt, Iterations, HashAlgorithmName.SHA256, 32), salt);
    }

    public static bool Verify(string password, byte[] hash, byte[] salt) =>
        CryptographicOperations.FixedTimeEquals(
            Rfc2898DeriveBytes.Pbkdf2(password, salt, Iterations, HashAlgorithmName.SHA256, 32), hash);

    // Admin status is decided on the server from configuration, never from the client.
    public bool IsAdmin(string email) => AdminEmail.Length > 0 && email.Trim().ToLowerInvariant() == AdminEmail;

    public string MakeToken(string id, string email, string name, string role, string familyId)
    {
        var claims = new List<Claim>
        {
            new("sub", id), new("email", email), new("name", name), new("role", role), new("fid", familyId),
            new("admin", IsAdmin(email) ? "1" : "0")
        };
        var jwt = new JwtSecurityToken(claims: claims, expires: DateTime.UtcNow.AddHours(_hours),
            signingCredentials: new SigningCredentials(_key, SecurityAlgorithms.HmacSha256));
        return new JwtSecurityTokenHandler().WriteToken(jwt);
    }

    public SymmetricSecurityKey Key => _key;
}

/// The signed-in user, read from the JWT.
public sealed record Me(string Id, string Email, string Name, string Role, string FamilyId, bool Admin)
{
    public bool CanWrite => Admin || Role != "caregiver";   // same rule as the frontend: caregivers are read-only

    public static Me From(ClaimsPrincipal u) => new(
        u.FindFirstValue("sub")!, u.FindFirstValue("email")!, u.FindFirstValue("name") ?? "",
        u.FindFirstValue("role") ?? "parent", u.FindFirstValue("fid")!, u.FindFirstValue("admin") == "1");
}
