using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;


namespace Parking.Domain.Core
{
    public class Color
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; }

        public string HEX { get; set; }

        [JsonIgnore]
        public ICollection<Car> Cars { get; set; }

    }
}