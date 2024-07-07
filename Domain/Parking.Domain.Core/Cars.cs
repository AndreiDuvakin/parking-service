using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;


namespace Parking.Domain.Core
{
    public class Car
    {
        public int Id { get; set; }

        [Required]
        public string Number { get; set; }

        [Required]
        public int ColorId { get; set; }

        [JsonIgnore]
        public Color Color { get; set; }

        [Required]
        public int OwnerId { get; set; }

        [JsonIgnore]
        public Owner Owner { get; set; }

        [Required]
        public int ModelId { get; set; }

        [JsonIgnore]
        public Model Model { get; set; }

        [JsonIgnore]
        public ICollection<Order> Orders { get; set; }

    }
}