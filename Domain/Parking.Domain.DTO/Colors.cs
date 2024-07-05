using System.ComponentModel.DataAnnotations;


namespace Parking.Domain.DTO
{
    public class ColorDto
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string HEX { get; set; }
        public List<int> CarIds { get; set; }

        public ColorDto()
        {
            CarIds = new List<int>();
        }
    }

}