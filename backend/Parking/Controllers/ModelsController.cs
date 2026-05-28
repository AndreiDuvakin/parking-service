using Parking.Domain.Core;
using Microsoft.AspNetCore.Mvc;
using Parking.Domain.Interfaces;
using Parking.Domain.DTO;

namespace Parking.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ModelsController : ControllerBase
    {
        private readonly IModelsRepository _modelsRepository;

        public ModelsController(IModelsRepository modelsRepository)
        {
            _modelsRepository = modelsRepository;
        }

        // GET: api/models
        [HttpGet]
        public IActionResult GetAllModels()
        {
            var models = _modelsRepository.GetAll();
            return Ok(models);
        }

        // GET: api/models/{id}
        [HttpGet("{id}")]
        public IActionResult GetModelById(int id)
        {
            var model = _modelsRepository.GetById(id);
            if (model == null)
            {
                return NotFound();
            }
            return Ok(model);
        }

        // POST: api/models
        [HttpPost]
        public IActionResult CreateModel([FromBody] ModelCreateDto model)
        {
            if (model == null)
            {
                return BadRequest();
            }

            Model newModel = new Model()
            {
                Name = model.Name,
                Year = model.Year,
                IsElectric = model.IsElectric,
                MarkId = model.MarkId
            };

            _modelsRepository.Add(newModel);
            return CreatedAtAction(nameof(GetModelById), new { id = newModel.Id }, newModel);
        }

        // PUT: api/models/{id}
        [HttpPut("{id}")]
        public IActionResult UpdateModel(int id, [FromBody] ModelUpdateDto model)
        {
            if (model == null)
            {
                return BadRequest();
            }

            var existingModel = _modelsRepository.GetById(id);
            if (existingModel == null)
            {
                return NotFound();
            }

            existingModel.Name = model.Name;
            existingModel.Year = model.Year;
            existingModel.IsElectric = model.IsElectric;
            existingModel.MarkId = model.MarkId;

            _modelsRepository.Update(existingModel);
            return NoContent();
        }

        // DELETE: api/models/{id}
        [HttpDelete("{id}")]
        public IActionResult DeleteModel(int id)
        {
            var model = _modelsRepository.GetById(id);
            if (model == null)
            {
                return NotFound();
            }

            _modelsRepository.Delete(model);
            return NoContent();
        }
    }
}
