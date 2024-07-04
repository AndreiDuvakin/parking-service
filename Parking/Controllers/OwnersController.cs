using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Parking.Domain.Core;
using Parking.Domain.Interfaces;

namespace Parking.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OwnersController : ControllerBase
    {
        private readonly IOwnersRepository _ownersRepository;

        public OwnersController(IOwnersRepository ownersRepository)
        {
            _ownersRepository = ownersRepository;
        }

        // GET: api/owners
        [HttpGet]
        public IActionResult GetAllOwners()
        {
            var owners = _ownersRepository.GetAll();
            return Ok(owners);
        }

        // GET: api/owners/{id}
        [HttpGet("{id}")]
        public IActionResult GetOwnerById(int id)
        {
            var owner = _ownersRepository.GetById(id);
            if (owner == null)
            {
                return NotFound();
            }
            return Ok(owner);
        }

        // POST: api/owners
        [HttpPost]
        public IActionResult CreateOwner([FromBody] Owner owner)
        {
            if (owner == null)
            {
                return BadRequest();
            }

            _ownersRepository.Add(owner);
            return CreatedAtAction(nameof(GetOwnerById), new { id = owner.Id }, owner);
        }

        // PUT: api/owners/{id}
        [HttpPut("{id}")]
        public IActionResult UpdateOwner(int id, [FromBody] Owner owner)
        {
            if (owner == null || owner.Id != id)
            {
                return BadRequest();
            }

            var existingOwner = _ownersRepository.GetById(id);
            if (existingOwner == null)
            {
                return NotFound();
            }

            existingOwner.FirstName = owner.FirstName;
            existingOwner.LastName = owner.LastName;
            existingOwner.Patronymic = owner.Patronymic;
            existingOwner.Phone = owner.Phone;
            existingOwner.Email = owner.Email;
            existingOwner.Birthday = owner.Birthday;

            _ownersRepository.Update(existingOwner);
            return NoContent();
        }

        // DELETE: api/owners/{id}
        [HttpDelete("{id}")]
        public IActionResult DeleteOwner(int id)
        {
            var owner = _ownersRepository.GetById(id);
            if (owner == null)
            {
                return NotFound();
            }

            _ownersRepository.Delete(owner);
            return NoContent();
        }
    }
}
