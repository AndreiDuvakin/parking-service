using System.ComponentModel.DataAnnotations;


namespace Parking.Domain.DTO
{
    public class ParkingPlaceDto
    {
        public int Id { get; set; }
        public int Number { get; set; }
        public bool HasCharging { get; set; }
        public bool IsFree { get; set; }
        public int FloorId { get; set; }
    }
}