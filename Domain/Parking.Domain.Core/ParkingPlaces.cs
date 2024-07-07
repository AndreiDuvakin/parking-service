using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;


namespace Parking.Domain.Core
{
    public class ParkingPlace
    {
        public int Id { get; set; }

        [Required]
        public int Number { get; set; }

        [Required]
        public bool HasCharging { get; set; }

        [Required]
        public bool IsFree { get; set; }

        public int FloorId { get; set; }

        [JsonIgnore]
        public Floor Floor { get; set; }

        [JsonIgnore]
        public ICollection<Order> Orders { get; set; }

        public ParkingPlace()
        {
            Floor = new Floor();
            Orders = [];
        }
    }
}