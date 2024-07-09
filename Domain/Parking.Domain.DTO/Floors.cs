namespace Parking.Domain.DTO
{

    public class FloorDto
    {
        public int Id { get; set; }
        public string Number { get; set; }
        public int FreeCount { get; set; }
        public List<int> ParkingPlaceIds { get; set; }

        public FloorDto()
        {
            ParkingPlaceIds = new List<int>();
        }
    }

    public class FloorSimpleDto
    {
        public string Number { get; set; }
    }
    public class  FloorCreateDto : FloorSimpleDto;
    public class FloorUpdateDto : FloorSimpleDto;
}