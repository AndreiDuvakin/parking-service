namespace Parking.Domain.DTO
{
    public class OrderGetDto
    {
        public int Id { get; set; }
        public int PaitDays { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public bool IsDelay { get; set; }
        public float Price { get; set; }
        public int CarId { get; set; }
        public string CarNumber { get; set; }
        public string CarModel { get; set; }
        public string CarMark { get; set; }
        public int StaffId { get; set; }
        public string StaffFirstName { get; set; }
        public string StaffLastName { get; set; }
        public int ParkingPlaceId { get; set; }
        public int ParkingPlaceNumber { get; set; }
    }

    public class OrderSimpleDto
    {
        public int PaitDays { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public bool IsDelay { get; set; }
        public float Price { get; set; }
        public int CarId { get; set; }
        public int StaffId { get; set; }
        public int ParkingPlaceId { get; set; }
    }
    public class OrderCreateDto : OrderSimpleDto;
    public class OrderUpdateDto : OrderSimpleDto;
}