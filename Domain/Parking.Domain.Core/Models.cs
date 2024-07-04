using System.ComponentModel.DataAnnotations;


namespace Parking.Domain.Core
{
    public class Model
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; }

        [Required]
        public int Year { get; set; }

        [Required]
        public bool IsElectric { get; set; }

        [Required]
        public int MarkId { get; set; }

        public Mark Mark { get; set; }

        public ICollection<Car> Cars { get; set; }

        public Model()
        {
            Name = string.Empty;
            Mark = new Mark();
            Cars = [];
        }
    }
}