using System.ComponentModel.DataAnnotations;


namespace Parking.Domain.Models
{
    public class Floor
    {
        public int Id { get; set; }

        [Required]
        public string Number { get; set; }

        public int FreeCount { get; set; }

        public ICollection<ParkingPlace> ParkingPlaces { get; set; }
    }
}