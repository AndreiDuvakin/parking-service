using Parking.Domain.Core;
using Microsoft.AspNetCore.Mvc;
using Parking.Domain.Interfaces;

namespace Parking.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StaffController : ControllerBase
    {
        private readonly IStaffRepository _staffRepository;

        public StaffController(IStaffRepository staffRepository)
        {
            _staffRepository = staffRepository;
        }

        // GET: api/staff
        [HttpGet]
        public IActionResult GetAllStaff()
        {
            var staff = _staffRepository.GetAll();
            return Ok(staff);
        }

        // GET: api/staff/{id}
        [HttpGet("{id}")]
        public IActionResult GetStaffById(int id)
        {
            var staff = _staffRepository.GetById(id);
            if (staff == null)
            {
                return NotFound();
            }
            return Ok(staff);
        }

        // POST: api/staff
        [HttpPost]
        public IActionResult CreateStaff([FromBody] Staff staff)
        {
            if (staff == null)
            {
                return BadRequest();
            }

            _staffRepository.Add(staff);
            return CreatedAtAction(nameof(GetStaffById), new { id = staff.Id }, staff);
        }

        // PUT: api/staff/{id}
        [HttpPut("{id}")]
        public IActionResult UpdateStaff(int id, [FromBody] Staff staff)
        {
            if (staff == null || staff.Id != id)
            {
                return BadRequest();
            }

            var existingStaff = _staffRepository.GetById(id);
            if (existingStaff == null)
            {
                return NotFound();
            }

            existingStaff.FirstName = staff.FirstName;
            existingStaff.LastName = staff.LastName;
            existingStaff.Patronymic = staff.Patronymic;
            existingStaff.Phone = staff.Phone;
            existingStaff.Email = staff.Email;
            existingStaff.Birthday = staff.Birthday;
            existingStaff.Login = staff.Login;
            existingStaff.Password = staff.Password;
            existingStaff.PostId = staff.PostId; // assuming PostId can be updated

            _staffRepository.Update(existingStaff);
            return NoContent();
        }

        // DELETE: api/staff/{id}
        [HttpDelete("{id}")]
        public IActionResult DeleteStaff(int id)
        {
            var staff = _staffRepository.GetById(id);
            if (staff == null)
            {
                return NotFound();
            }

            _staffRepository.Delete(staff);
            return NoContent();
        }
    }
}
