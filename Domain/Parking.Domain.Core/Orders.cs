using System.ComponentModel.DataAnnotations;


namespace Parking.Domain.Core
{
    public class Order
    {
        public int Id { get; set; }

        [Required]
        public int PaitDays { get; set; }

        [Required]
        public DateTime StartDate { get; set; }

        [Required]
        public bool IsDelay { get; set; } = false;

        [Required]
        public float Price { get; set; }

        [Required]
        public int CarId { get; set; }

        public Car Car { get; set; }

        [Required]
        public int StaffId { get; set; }

        public Staff Staff { get; set; }

        [Required]
        public int ParkingPlaceId { get; set; }

        public ParkingPlace ParkingPlace { get; set; }

        public Order()
        {
            Car = new Car();
            Staff = new Staff();
            ParkingPlace = new ParkingPlace();
        }
    }
}