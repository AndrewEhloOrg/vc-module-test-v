using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using VirtoCommerce.TestV.Data.Repositories;

namespace VirtoCommerce.TestV.Data.PostgreSql;

public class DesignTimeDbContextFactory : IDesignTimeDbContextFactory<TestVDbContext>
{
    public TestVDbContext CreateDbContext(string[] args)
    {
        var builder = new DbContextOptionsBuilder<TestVDbContext>();
        var connectionString = args.Length != 0 ? args[0] : "Server=localhost;Username=virto;Password=virto;Database=VirtoCommerce3;";

        builder.UseNpgsql(
            connectionString,
            options => options.MigrationsAssembly(typeof(PostgreSqlDataAssemblyMarker).Assembly.GetName().Name));

        return new TestVDbContext(builder.Options);
    }
}
