using Microsoft.AspNetCore.Mvc;
using Parking.Domain.Core;
using Parking.Domain.Interfaces;
using Parking.Domain.DTO;

namespace Parking.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MarksController : Controller
    {
        private readonly IMarksRepository _marksRepository;

        public MarksController(IMarksRepository marksRepository)
        {
            _marksRepository = marksRepository;
        }

        // GET: api/marks
        [HttpGet]
        public IActionResult GetAllMarks()
        {
            var marks = _marksRepository.GetAll();
            return Ok(marks);
        }

        // GET: api/marks/{id}
        [HttpGet("{id}")]
        public IActionResult GetMarkById(int id)
        {
            var mark = _marksRepository.GetById(id);
            if (mark == null)
            {
                return NotFound();
            }
            return Ok(mark);
        }

        // POST: api/marks
        [HttpPost]
        public IActionResult CreateMark([FromBody] MarkCreateDto mark)
        {
            if (mark == null)
            {
                return BadRequest();
            }

            Mark newMark = new Mark()
            {
                Name = mark.Name,
            };

            _marksRepository.Add(newMark);
            return CreatedAtAction(nameof(GetMarkById), new { id = newMark.Id }, newMark);
        }

        // PUT: api/marks/{id}
        [HttpPut("{id}")]
        public IActionResult UpdateMark(int id, [FromBody] MarkUpdateDto mark)
        {
            if (mark == null)
            {
                return BadRequest();
            }

            var existingMark = _marksRepository.GetById(id);
            if (existingMark == null)
            {
                return NotFound();
            }

            existingMark.Name = mark.Name;

            _marksRepository.Update(existingMark);
            return NoContent();
        }

        // DELETE: api/marks/{id}
        [HttpDelete("{id}")]
        public IActionResult DeleteMark(int id)
        {
            var mark = _marksRepository.GetById(id);
            if (mark == null)
            {
                return NotFound();
            }

            _marksRepository.Delete(mark);
            return NoContent();
        }
    }
}
