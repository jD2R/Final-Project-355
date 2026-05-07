
namespace backend.Models
{
    public class Challenge
    {
        public int Id { get; set; }
        public required string Name { get; set; }
        public string Description { get; set; } = "";
        public required int Difficulty { get; set; }
        public string[] Tags { get; set; } = { };
    }
}
