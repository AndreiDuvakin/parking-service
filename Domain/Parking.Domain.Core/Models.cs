using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;


namespace Parking.Domain.Core
{
    public class Model
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; }

        [Required]
        public int Year { get; set; }

        [Required]
        public bool IsElectric { get; set; }

        [Required]
        public int MarkId { get; set; }
        [JsonIgnore]
        public Mark Mark { get; set; }
        [JsonIgnore]
        public ICollection<Car> Cars { get; set; }

    }
}