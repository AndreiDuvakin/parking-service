using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Parking.Domain.Core;
using Parking.Domain.Interfaces;

namespace Parking.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ParkingPlacesController : ControllerBase
    {
        private readonly IParkingPlacesRepository _parkingPlacesRepository;

        public ParkingPlacesController(IParkingPlacesRepository parkingPlacesRepository)
        {
            _parkingPlacesRepository = parkingPlacesRepository;
        }

        // GET: api/parkingplaces
        [HttpGet]
        public IActionResult GetAllParkingPlaces()
        {
            var parkingPlaces = _parkingPlacesRepository.GetAll();
            return Ok(parkingPlaces);
        }

        // GET: api/parkingplaces/{id}
        [HttpGet("{id}")]
        public IActionResult GetParkingPlaceById(int id)
        {
            var parkingPlace = _parkingPlacesRepository.GetById(id);
            if (parkingPlace == null)
            {
                return NotFound();
            }
            return Ok(parkingPlace);
        }

        // POST: api/parkingplaces
        [HttpPost]
        public IActionResult CreateParkingPlace([FromBody] ParkingPlace parkingPlace)
        {
            if (parkingPlace == null)
            {
                return BadRequest();
            }

            _parkingPlacesRepository.Add(parkingPlace);
            return CreatedAtAction(nameof(GetParkingPlaceById), new { id = parkingPlace.Id }, parkingPlace);
        }

        // PUT: api/parkingplaces/{id}
        [HttpPut("{id}")]
        public IActionResult UpdateParkingPlace(int id, [FromBody] ParkingPlace parkingPlace)
        {
            if (parkingPlace == null || parkingPlace.Id != id)
            {
                return BadRequest();
            }

            var existingParkingPlace = _parkingPlacesRepository.GetById(id);
            if (existingParkingPlace == null)
            {
                return NotFound();
            }

            existingParkingPlace.Number = parkingPlace.Number;
            existingParkingPlace.HasCharging = parkingPlace.HasCharging;
            existingParkingPlace.IsFree = parkingPlace.IsFree;
            existingParkingPlace.FloorId = parkingPlace.FloorId; // assuming FloorId can be updated

            _parkingPlacesRepository.Update(existingParkingPlace);
            return NoContent();
        }

        // DELETE: api/parkingplaces/{id}
        [HttpDelete("{id}")]
        public IActionResult DeleteParkingPlace(int id)
        {
            var parkingPlace = _parkingPlacesRepository.GetById(id);
            if (parkingPlace == null)
            {
                return NotFound();
            }

            _parkingPlacesRepository.Delete(parkingPlace);
            return NoContent();
        }
    }
}
