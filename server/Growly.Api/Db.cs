using Microsoft.Data.SqlClient;

namespace Growly.Api;

public sealed class Db
{
    private readonly string _cs;
    public Db(IConfiguration cfg) => _cs = cfg.GetConnectionString("Default")
        ?? throw new InvalidOperationException("ConnectionStrings:Default is missing");

    public async Task<SqlConnection> OpenAsync()
    {
        var c = new SqlConnection(_cs);
        await c.OpenAsync();
        return c;
    }
}
