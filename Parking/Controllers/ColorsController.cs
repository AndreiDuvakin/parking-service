using Parking.Domain.Core;
using Microsoft.AspNetCore.Mvc;
using Parking.Domain.Interfaces;

namespace Parking.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ColorsController : Controller
    {
        private readonly IColorsRepository _colorsRepository;

        public ColorsController(IColorsRepository colorsRepository)
        {
            _colorsRepository = colorsRepository;
        }

        // GET: api/colors
        [HttpGet]
        public IActionResult GetAllColors()
        {
            var colors = _colorsRepository.GetAll();
            return Ok(colors);
        }

        // GET: api/colors/{id}
        [HttpGet("{id}")]
        public IActionResult GetColorById(int id)
        {
            var color = _colorsRepository.GetById(id);
            if (color == null)
            {
                return NotFound();
            }
            return Ok(color);
        }

        // POST: api/colors
        [HttpPost]
        public IActionResult CreateColor([FromBody] Color color)
        {
            if (color == null)
            {
                return BadRequest();
            }

            _colorsRepository.Add(color);
            return CreatedAtAction(nameof(GetColorById), new { id = color.Id }, color);
        }

        // PUT: api/colors/{id}
        [HttpPut("{id}")]
        public IActionResult UpdateColor(int id, [FromBody] Color color)
        {
            if (color == null || color.Id != id)
            {
                return BadRequest();
            }

            var existingColor = _colorsRepository.GetById(id);
            if (existingColor == null)
            {
                return NotFound();
            }

            existingColor.Name = color.Name;
            existingColor.HEX = color.HEX;

            _colorsRepository.Update(existingColor);
            return NoContent();
        }

        // DELETE: api/colors/{id}
        [HttpDelete("{id}")]
        public IActionResult DeleteColor(int id)
        {
            var color = _colorsRepository.GetById(id);
            if (color == null)
            {
                return NotFound();
            }

            _colorsRepository.Delete(color);
            return NoContent();
        }
    }
}
