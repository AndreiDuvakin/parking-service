using Microsoft.AspNetCore.Mvc;
using Parking.Domain.Core;
using Parking.Domain.Interfaces;
using Parking.Domain.DTO;

namespace Parking.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FloorsController : ControllerBase
    {
        private readonly IFloorsRepository _floorsRepository;

        public FloorsController(IFloorsRepository floorsRepository)
        {
            _floorsRepository = floorsRepository;
        }

        // GET: api/floors
        [HttpGet]
        public IActionResult GetAllFloors()
        {
            var floors = _floorsRepository.GetAll();
            return Ok(floors);
        }

        // GET: api/floors/{id}
        [HttpGet("{id}")]
        public IActionResult GetFloorById(int id)
        {
            var floor = _floorsRepository.GetById(id);
            if (floor == null)
            {
                return NotFound();
            }
            return Ok(floor);
        }

        // POST: api/floors
        [HttpPost]
        public IActionResult CreateFloor([FromBody] FloorCreateDto floor)
        {
            if (floor == null)
            {
                return BadRequest();
            }

            Floor newFloor = new Floor()
            {
                Number = floor.Number,
            };

            _floorsRepository.Add(newFloor);
            return CreatedAtAction(nameof(GetFloorById), new { id = newFloor.Id }, newFloor);
        }

        // PUT: api/floors/{id}
        [HttpPut("{id}")]
        public IActionResult UpdateFloor(int id, [FromBody] FloorUpdateDto floor)
        {
            if (floor == null)
            {
                return BadRequest();
            }

            var existingFloor = _floorsRepository.GetById(id);
            if (existingFloor == null)
            {
                return NotFound();
            }

            existingFloor.Number = floor.Number;

            _floorsRepository.Update(existingFloor);
            return NoContent();
        }

        // DELETE: api/floors/{id}
        [HttpDelete("{id}")]
        public IActionResult DeleteFloor(int id)
        {
            var floor = _floorsRepository.GetById(id);
            if (floor == null)
            {
                return NotFound();
            }

            _floorsRepository.Delete(floor);
            return NoContent();
        }
    }
}
