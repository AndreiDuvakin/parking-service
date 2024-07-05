using System.ComponentModel.DataAnnotations;


namespace Parking.Domain.DTO
{
    public class StaffDto
    {
        public int Id { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Patronymic { get; set; }
        public string Phone { get; set; }
        public string Email { get; set; }
        public DateTime Birthday { get; set; }
        public string Login { get; set; }
        public string Password { get; set; }
        public int PostId { get; set; }
        public string PostName { get; set; } // Assuming you want to include Post information
    }
}