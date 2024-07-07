using System.ComponentModel.DataAnnotations;


namespace Parking.Domain.Core
{
    public class Color
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; }

        public string HEX { get; set; }

        public ICollection<Car> Cars { get; set; }

    }
}