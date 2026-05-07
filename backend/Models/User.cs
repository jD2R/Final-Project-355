
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace backend.Models
{
    public class User
    {
        public int Id { get; set; }
        public required string Username { get; set; }
        [JsonIgnore] // do not serialize the password hash
        public string? PasswordHash { get; set; }
        public string? Email { get; set; }
        public string? FirstName { get; set; } = null;
        public string? LastName { get; set; } = null;
        public bool IsActive { get; set; } = true;
        public bool IsAdmin { get; set; } = false;
        [NotMapped] // do not map this property to the database
        public string? Token { get; set; }
    }
}
