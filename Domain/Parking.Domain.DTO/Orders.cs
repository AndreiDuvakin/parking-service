using System.ComponentModel.DataAnnotations;


namespace Parking.Domain.DTO
{
    public class OrderDto
    {
        public int Id { get; set; }
        public int PaidDays { get; set; }
        public DateTime StartDate { get; set; }
        public bool IsDelay { get; set; }
        public float Price { get; set; }
        public int CarId { get; set; }
        public int StaffId { get; set; }
        public int ParkingPlaceId { get; set; }
    }
}