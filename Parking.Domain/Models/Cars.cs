using System.ComponentModel.DataAnnotations;


namespace Parking.Domain.Models
{
    public class Car
    {
        public int Id { get; set; }

        [Required]
        public string Number { get; set; }

        [Required]
        public int ColorId { get; set; }

        public Color Color { get; set; }

        [Required]
        public int OwnerId { get; set; }

        public Owner Owner { get; set; }

        [Required]
        public int ModelId { get; set; }

        public Model Model { get; set; }

        public ICollection<Order> Orders { get; set; }
    }
}