using Microsoft.AspNetCore.Mvc;
using Parking.Domain.Core;
using Parking.Domain.DTO;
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
            var parkingPlaces = _parkingPlacesRepository.GetAll()
                .Select(pp => new ParkingPlaceGetDto
                {
                    Id = pp.Id,
                    Number = pp.Number,
                    HasCharging = pp.HasCharging,
                    IsFree = pp.IsFree,
                    FloorId = pp.FloorId,
                    FloorNumber = pp.Floor.Number 
                })
                .ToList();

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

            var parkingPlaceDto = new ParkingPlaceGetDto
            {
                Id = parkingPlace.Id,
                Number = parkingPlace.Number,
                HasCharging = parkingPlace.HasCharging,
                IsFree = parkingPlace.IsFree,
                FloorId = parkingPlace.FloorId,
                FloorNumber = parkingPlace.Floor.Number 
            };

            return Ok(parkingPlaceDto);
        }

        // POST: api/parkingplaces
        [HttpPost]
        public IActionResult CreateParkingPlace([FromBody] ParkingPlacesCreateDto parkingPlaceDto)
        {
            if (parkingPlaceDto == null)
            {
                return BadRequest();
            }

            var parkingPlace = new ParkingPlace
            {
                Number = parkingPlaceDto.Number,
                HasCharging = parkingPlaceDto.HasCharging,
                IsFree = parkingPlaceDto.IsFree,
                FloorId = parkingPlaceDto.FloorId
            };

            _parkingPlacesRepository.Add(parkingPlace);

            // Map to DTO for response
            var createdParkingPlaceDto = new ParkingPlaceGetDto
            {
                Id = parkingPlace.Id,
                Number = parkingPlace.Number,
                HasCharging = parkingPlace.HasCharging,
                IsFree = parkingPlace.IsFree,
                FloorId = parkingPlace.FloorId,
                FloorNumber = parkingPlace.Floor.Number
            };

            return CreatedAtAction(nameof(GetParkingPlaceById), new { id = createdParkingPlaceDto.Id }, createdParkingPlaceDto);
        }

        // PUT: api/parkingplaces/{id}
        [HttpPut("{id}")]
        public IActionResult UpdateParkingPlace(int id, [FromBody] ParkingPlacesUpdateDto parkingPlaceDto)
        {
            if (parkingPlaceDto == null || parkingPlaceDto.Id != id)
            {
                return BadRequest();
            }

            var existingParkingPlace = _parkingPlacesRepository.GetById(id);
            if (existingParkingPlace == null)
            {
                return NotFound();
            }

            existingParkingPlace.Number = parkingPlaceDto.Number;
            existingParkingPlace.HasCharging = parkingPlaceDto.HasCharging;
            existingParkingPlace.IsFree = parkingPlaceDto.IsFree;
            existingParkingPlace.FloorId = parkingPlaceDto.FloorId;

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
