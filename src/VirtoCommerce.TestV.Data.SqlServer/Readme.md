## Package manager
```
Add-Migration Initial -Context VirtoCommerce.TestV.Data.Repositories.TestVDbContext -Project VirtoCommerce.TestV.Data.SqlServer -StartupProject VirtoCommerce.TestV.Data.SqlServer -OutputDir Migrations -Verbose -Debug
```

### Entity Framework Core Commands
```
dotnet tool install --global dotnet-ef --version 10.0.1
```

**Generate Migrations**
```
dotnet ef migrations add Initial
dotnet ef migrations add Update1
dotnet ef migrations add Update2
```
etc..

**Apply Migrations**
```
dotnet ef database update -- "{connection string}"
```
