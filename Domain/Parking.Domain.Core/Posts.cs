using System.ComponentModel.DataAnnotations;


namespace Parking.Domain.Core
{
    public class Post
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; }

        public ICollection<Staff> Staff { get; set; }

        public Post()
        {
            Name = string.Empty;
            Staff = [];
        }
    }
}