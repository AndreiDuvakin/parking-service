using Microsoft.AspNetCore.Mvc;
using Parking.Domain.Core;
using Parking.Domain.DTO;
using Parking.Domain.Interfaces;

namespace Parking.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrdersController : Controller
    {
        private readonly IOrdersRepository _ordersRepository;

        public OrdersController(IOrdersRepository context)
        {
            _ordersRepository = context;
        }

        // GET: api/orders
        [HttpGet]
        public IActionResult GetAllOrders()
        {
            var orders = _ordersRepository.GetAll();
            return Ok(orders);
        }

        // GET: api/orders/{id}
        [HttpGet("{id}")]
        public IActionResult GetOrderById(int id)
        {
            var order = _ordersRepository.GetById(id);

            if (order == null)
            {
                return NotFound();
            }
            return Ok(order);
        }

        // POST: api/orders
        [HttpPost]
        public IActionResult CreateOrder([FromBody] OrderCreateDto orderDto)
        {
            if (orderDto == null)
            {
                return BadRequest();
            }
            DateTime startDateUtc = orderDto.StartDate.ToUniversalTime();
            DateTime endDateUtc = orderDto.EndDate.ToUniversalTime();


            Order order = new Order
            {
                PaitDays = orderDto.PaitDays,
                StartDate = startDateUtc,
                IsDelay = orderDto.IsDelay,
                Price = orderDto.Price,
                CarId = orderDto.CarId,
                StaffId = orderDto.StaffId,
                ParkingPlaceId = orderDto.ParkingPlaceId,
                EndDate = endDateUtc
            };

            _ordersRepository.Add(order);
            return CreatedAtAction(nameof(GetOrderById), new { id = order.Id }, order);
        }

        // PUT: api/orders/{id}
        [HttpPut("{id}")]
        public IActionResult UpdateOrder(int id, [FromBody] OrderUpdateDto orderDto)
        {
            if (orderDto == null)
            {
                return BadRequest();
            }

            var existingOrder = _ordersRepository.GetById(id);
            if (existingOrder == null)
            {
                return NotFound();
            }
            DateTime startDateUtc = orderDto.StartDate.ToUniversalTime();
          
            DateTime endDateUtc = orderDto.EndDate.ToUniversalTime();
            existingOrder.EndDate = endDateUtc;

            existingOrder.PaitDays = orderDto.PaitDays;
            existingOrder.StartDate = startDateUtc;
            existingOrder.StartDate = startDateUtc;
            existingOrder.IsDelay = orderDto.IsDelay;
            existingOrder.Price = orderDto.Price;
            existingOrder.CarId = orderDto.CarId;
            existingOrder.StaffId = orderDto.StaffId;
            existingOrder.ParkingPlaceId = orderDto.ParkingPlaceId;

            _ordersRepository.Update(existingOrder);

            return NoContent();
        }

        // DELETE: api/orders/{id}
        [HttpDelete("{id}")]
        public IActionResult DeleteOrder(int id)
        {
            var order = _ordersRepository.GetById(id);
            if (order == null)
            {
                return NotFound();
            }

            _ordersRepository.Delete(order);

            return NoContent();
        }
    }
}
