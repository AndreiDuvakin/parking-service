using Microsoft.EntityFrameworkCore;
using Parking.Domain.Core;

namespace Parking.Infrastructure.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }
        
        public DbSet<Car> Cars { get; set; }
        public DbSet<Color> Colors { get; set; }
        public DbSet<Floor> Floors { get; set; }
        public DbSet<Mark> Marks { get; set; }
        public DbSet<Model> Models { get; set; }
        public DbSet<Order> Orders { get; set; }
        public DbSet<Owner> Owners { get; set; }
        public DbSet<ParkingPlace> ParkingPlaces { get; set; }
        public DbSet<Post> Posts { get; set; }
        public DbSet<Staff> Staff { get; set; }

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            if (!optionsBuilder.IsConfigured)
            {
                optionsBuilder.UseNpgsql(
                    "Host=188.68.221.227;Port=5432;Database=parking_db;Username=parking_user;Password=cf23-h-5n-bq-43f-g65-n—wda3fkjn45jhg4;",
                    options => options.MigrationsAssembly("Parking")
                );
            }
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Car>()
                .HasIndex(c => c.Number)
                .IsUnique();

            modelBuilder.Entity<Car>()
                .HasOne(c => c.Color)
                .WithMany(color => color.Cars)
                .HasForeignKey(c => c.ColorId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Car>()
                .HasOne(c => c.Owner)
                .WithMany(owner => owner.Cars)
                .HasForeignKey(c => c.OwnerId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Car>()
                .HasOne(c => c.Model)
                .WithMany(model => model.Cars)
                .HasForeignKey(c => c.ModelId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Model>()
                .HasOne(m => m.Mark)
                .WithMany(mark => mark.Models)
                .HasForeignKey(m => m.MarkId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Order>()
                .HasOne(o => o.Car)
                .WithMany(car => car.Orders)
                .HasForeignKey(o => o.CarId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Order>()
                .HasOne(o => o.Staff)
                .WithMany(staff => staff.Orders)
                .HasForeignKey(o => o.StaffId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Order>()
                .HasOne(o => o.ParkingPlace)
                .WithMany(pp => pp.Orders)
                .HasForeignKey(o => o.ParkingPlaceId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<ParkingPlace>()
                .HasOne(pp => pp.Floor)
                .WithMany(floor => floor.ParkingPlaces)
                .HasForeignKey(pp => pp.FloorId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Staff>()
                .HasOne(s => s.Post)
                .WithMany(post => post.Staff)
                .HasForeignKey(s => s.PostId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}