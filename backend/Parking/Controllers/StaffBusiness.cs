using Microsoft.AspNetCore.Mvc;
using Parking.Models;
using Parking.Application.Interfaces;

namespace Parking.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StaffBusinessController : ControllerBase
    {
        private readonly IStaffBusiness _staffBusiness; // Используем интерфейс

        public StaffBusinessController(IStaffBusiness staffBusiness)
        {
            _staffBusiness = staffBusiness;
        }

        // POST: api/staff/login
        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginModel loginModel)
        {
            if (loginModel == null || string.IsNullOrEmpty(loginModel.Login) || string.IsNullOrEmpty(loginModel.Password))
            {
                return BadRequest("Invalid login data");
            }

            var staff = _staffBusiness.Login(loginModel.Login, loginModel.Password);

            if (staff == null)
            {
                return Unauthorized("Invalid login or password");
            }

            return Ok(staff);
        }
    }
}
