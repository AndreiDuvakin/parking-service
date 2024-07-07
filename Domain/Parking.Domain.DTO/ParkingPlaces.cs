namespace Parking.Domain.DTO
{
    public class ParkingPlaceGetDto
    {
        public int Id { get; set; }
        public int Number { get; set; }
        public bool HasCharging { get; set; }
        public bool IsFree { get; set; }
        public int FloorId { get; set; }

        public string FloorNumber { get; set; }
    }

    public class ParkingPlacesSimpleDto
    {
        public int Id { get; set; }
        public int Number { get; set; }
        public bool HasCharging { get; set; }
        public bool IsFree { get; set; }
        public int FloorId { get; set; }
    }

    public class ParkingPlacesCreateDto : ParkingPlacesSimpleDto;

    public class ParkingPlacesUpdateDto : ParkingPlacesSimpleDto;
}