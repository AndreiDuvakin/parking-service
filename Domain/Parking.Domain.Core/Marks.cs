using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;


namespace Parking.Domain.Core
{
    public class Mark
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; }

        [JsonIgnore]
        public ICollection<Model> Models { get; set; }

    }
}