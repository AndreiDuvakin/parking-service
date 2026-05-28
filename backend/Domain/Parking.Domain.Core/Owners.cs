using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;


namespace Parking.Domain.Core
{
    public class Owner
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

        [JsonIgnore]
        public ICollection<Car> Cars { get; set; }

    }
}