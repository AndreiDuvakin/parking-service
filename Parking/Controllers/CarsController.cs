using Microsoft.AspNetCore.Mvc;
using Parking.Domain.Core;
using Parking.Domain.DTO;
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
        public IActionResult CreateCar([FromBody] CarCreateDto carDto)
        {

            Console.WriteLine(carDto.ColorId);
            Console.WriteLine("1111111111111111111111111111111111111111");
            if (carDto == null)
            {
                return BadRequest();
            }

            var car = new Car
            {
                Number = carDto.Number,
                ColorId = carDto.ColorId,
                OwnerId = carDto.OwnerId,
                ModelId = carDto.ModelId
            };

            _carsRepository.Add(car);
            return CreatedAtAction(nameof(GetCarById), new { id = car.Id }, car);
        }


        // PUT: api/cars/{id}
        [HttpPut("{id}")]
        public IActionResult UpdateCar(int id, [FromBody] UpdateCarDto carDto)
        {
            if (carDto == null)
            {
                return BadRequest();
            }

            var existingCar = _carsRepository.GetById(id);
            if (existingCar == null)
            {
                return NotFound();
            }

            existingCar.Number = carDto.Number;
            existingCar.ColorId = carDto.ColorId;
            existingCar.OwnerId = carDto.OwnerId;
            existingCar.ModelId = carDto.ModelId;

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
