using System.ComponentModel.DataAnnotations;


namespace Parking.Domain.Models
{
    public class Post
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; }

        public ICollection<Staff> Staff { get; set; }
    }
}