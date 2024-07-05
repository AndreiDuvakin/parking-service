using System.ComponentModel.DataAnnotations;


namespace Parking.Domain.DTO
{
    public class MarkDto
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public List<int> ModelIds { get; set; }

        public MarkDto()
        {
            ModelIds = new List<int>();
        }
    }
}