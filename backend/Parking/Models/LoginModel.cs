namespace Parking.Models
{
    public class LoginModel
    {
        public string Login { get; set; }
        public string Password { get; set; }

        public LoginModel()
        {
            Login = string.Empty;
            Password = string.Empty;
        }
    }
}
