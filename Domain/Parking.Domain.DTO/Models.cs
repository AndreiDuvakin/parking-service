using System.ComponentModel.DataAnnotations;


namespace Parking.Domain.DTO
{
    public class ModelDto
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public int Year { get; set; }
        public bool IsElectric { get; set; }
        public int MarkId { get; set; }
        public List<int> CarIds { get; set; }

        public ModelDto()
        {
            CarIds = new List<int>();
        }
    }
}