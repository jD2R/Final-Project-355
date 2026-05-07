
using backend.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using System.Text.Json;

namespace backend.Data
{
    public class ChallengeContext : DbContext
    {
        public ChallengeContext(DbContextOptions<ChallengeContext> options) : base(options)
        {
        }

        public DbSet<Challenge> Challenges { get; set; }
        public DbSet<User> Users { get; set; }

        // Database seeding (initial items to send GET requests)
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<Challenge>().HasData(
                new Challenge { Id = 1, Name = "Sample Easy Challenge", Description = "Description for Challenge 1", Difficulty = 1, Tags = [ "Hash", "JavaScript" ] },
                new Challenge { Id = 2, Name = "Sample Medium Challenge", Description = "Description for Challenge 2", Difficulty = 2, Tags = [ "Algorithms" ] },
                new Challenge { Id = 3, Name = "Sample Hard Challenge", Description = "Description for Challenge 3", Difficulty = 3, Tags = [] }
            );
        }
    }
}
