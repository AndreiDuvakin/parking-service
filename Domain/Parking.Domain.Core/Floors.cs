using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;


namespace Parking.Domain.Core
{

    public class Floor
    {
        public int Id { get; set; }

        [Required]
        public string Number { get; set; }

        public int FreeCount { get; set; }

        [JsonIgnore]
        public ICollection<ParkingPlace> ParkingPlaces { get; set; }

        public Floor()
        {
            Number = string.Empty;
            ParkingPlaces = new List<ParkingPlace>();
        }
    }
}