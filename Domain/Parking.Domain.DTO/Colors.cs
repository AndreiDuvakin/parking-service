namespace Parking.Domain.DTO
{
    public class ColorDto
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string HEX { get; set; }

    }

    public class ColorSimpleDto
    {
        public string Name { get; set; }
        public string HEX { get; set; }
    }

    public class ColorCreateDto : ColorSimpleDto;

    public class ColorUpdateDto : ColorSimpleDto;

}