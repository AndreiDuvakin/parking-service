using Microsoft.AspNetCore.Mvc;
using Parking.Domain.Core;
using Parking.Domain.Interfaces;

namespace Parking.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CarsController : Controller
    {
        private readonly ICarsRepository _carsRepository;

        public CarsController(ICarsRepository carsRepository)
        {
            _carsRepository = carsRepository;
        }

        // GET: api/cars
        [HttpGet]
        public IActionResult GetAllCars()
        {
            var cars = _carsRepository.GetAll();
            return Ok(cars);
        }

        // GET: api/cars/{id}
        [HttpGet("{id}")]
        public IActionResult GetCarById(int id)
        {
            var car = _carsRepository.GetById(id);
            if (car == null)
            {
                return NotFound();
            }
            return Ok(car);
        }

        // POST: api/cars
        [HttpPost]
        public IActionResult CreateCar([FromBody] Car car)
        {
            if (car == null)
            {
                return BadRequest();
            }

            _carsRepository.Add(car);
            return CreatedAtAction(nameof(GetCarById), new { id = car.Id }, car);
        }

        // PUT: api/cars/{id}
        [HttpPut("{id}")]
        public IActionResult UpdateCar(int id, [FromBody] Car car)
        {
            if (car == null || car.Id != id)
            {
                return BadRequest();
            }

            var existingCar = _carsRepository.GetById(id);
            if (existingCar == null)
            {
                return NotFound();
            }

            existingCar.Number = car.Number;
            existingCar.ColorId = car.ColorId;
            existingCar.OwnerId = car.OwnerId;
            existingCar.ModelId = car.ModelId;

            _carsRepository.Update(existingCar);
            return NoContent();
        }

        // DELETE: api/cars/{id}
        [HttpDelete("{id}")]
        public IActionResult DeleteCar(int id)
        {
            var car = _carsRepository.GetById(id);
            if (car == null)
            {
                return NotFound();
            }

            _carsRepository.Delete(car);
            return NoContent();
        }
    }


}
