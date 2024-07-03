using System.ComponentModel.DataAnnotations;


namespace MyWebApi.Models
{
    public class Mark
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; }

        public ICollection<Model> Models { get; set; }
    }
}