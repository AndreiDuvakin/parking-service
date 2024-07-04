using System.ComponentModel.DataAnnotations;


namespace Parking.Domain.Core
{
    public class Staff
    {
        public int Id { get; set; }

        [Required]
        public string FirstName { get; set; }

        [Required]
        public string LastName { get; set; }

        public string Patronymic { get; set; }

        [Required]
        public string Phone { get; set; }

        public string Email { get; set; }

        [Required]
        public DateTime Birthday { get; set; }

        [Required]
        public string Login { get; set; }

        [Required]
        public string Password { get; set; }

        [Required]
        public int PostId { get; set; }

        public Post Post { get; set; }

        public ICollection<Order> Orders { get; set; }

        public Staff()
        {
            FirstName = string.Empty;
            LastName = string.Empty;
            Patronymic = string.Empty;
            Phone = string.Empty;
            Email = string.Empty;
            Login = string.Empty;
            Password = string.Empty;
            Post = new Post();
            Orders = [];
        }
    }
}