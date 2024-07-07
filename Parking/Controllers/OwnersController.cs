using Microsoft.AspNetCore.Mvc;
using Parking.Domain.Core;
using Parking.Domain.Interfaces;
using Parking.Domain.DTO;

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
        public IActionResult CreateOwner([FromBody] OwnerCreateDto ownerDto)
        {
            if (ownerDto == null)
            {
                return BadRequest();
            }

            DateTime birthdayUtc = ownerDto.Birthday.ToUniversalTime();

            Owner newOwner = new Owner
            {
                FirstName = ownerDto.FirstName,
                LastName = ownerDto.LastName,
                Patronymic = ownerDto.Patronymic,
                Phone = ownerDto.Phone,
                Email = ownerDto.Email,
                Birthday = birthdayUtc
            };

            _ownersRepository.Add(newOwner);
            return CreatedAtAction(nameof(GetOwnerById), new { id = newOwner.Id }, newOwner);
        }

        // PUT: api/owners/{id}
        [HttpPut("{id}")]
        public IActionResult UpdateOwner(int id, [FromBody] OwnerUpdateDto ownerDto)
        {
            if (ownerDto == null)
            {
                return BadRequest();
            }

            var existingOwner = _ownersRepository.GetById(id);
            if (existingOwner == null)
            {
                return NotFound();
            }

            DateTime birthdayUtc = ownerDto.Birthday.ToUniversalTime();

            existingOwner.FirstName = ownerDto.FirstName;
            existingOwner.LastName = ownerDto.LastName;
            existingOwner.Patronymic = ownerDto.Patronymic;
            existingOwner.Phone = ownerDto.Phone;
            existingOwner.Email = ownerDto.Email;
            existingOwner.Birthday = birthdayUtc;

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
