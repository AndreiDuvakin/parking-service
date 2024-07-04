using System.ComponentModel.DataAnnotations;


namespace Parking.Domain.Core
{
    public class Mark
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; }

        public ICollection<Model> Models { get; set; }

        public Mark()
        {
            Name = string.Empty;
            Models = [];
        }
    }
}