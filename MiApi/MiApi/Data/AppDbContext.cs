using MiApi.Models;
using Microsoft.EntityFrameworkCore;
using MiApi.Models;


namespace MiApi.Data
{
    public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
    {
        public DbSet<Cliente> Clientes => Set<Cliente>();
    }
}
