using Microsoft.EntityFrameworkCore;
using Parking.Domain.Core;
using Parking.Domain.DTO;
using Parking.Domain.Interfaces;

namespace Parking.Infrastructure.Data
{
    public class OrdersRepository : IOrdersRepository
    {
        private readonly ApplicationDbContext _context;

        public OrdersRepository(ApplicationDbContext applicationDbContext)
        {
            _context = applicationDbContext;
        }

        public Order? GetById(int id)
        {
            return _context.Orders.Find(id);
        }

        public void Add(Order Order)
        {
            _context.Orders.Add(Order);
            _context.SaveChanges();
        }

        public void Update(Order Order)
        {
            _context.Orders.Update(Order);
            _context.SaveChanges();
        }

        public void Delete(Order Order)
        {
            _context.Orders.Remove(Order);
            _context.SaveChanges();
        }

        public IEnumerable<OrderGetDto> GetAll()
        {
            return _context.Orders
                .Include(o => o.Car)
                    .ThenInclude(c => c.Model)
                        .ThenInclude(m => m.Mark)
                .Include(o => o.ParkingPlace)
                .Include(o => o.Staff)
                .Select(order => new OrderGetDto
                {
                    Id = order.Id,
                    PaitDays = order.PaitDays,
                    StartDate = order.StartDate,
                    EndDate = (DateTime)(order.EndDate == null ? new DateTime() : order.EndDate),
                    IsDelay = order.IsDelay,
                    Price = order.Price,
                    CarId = order.CarId,
                    CarNumber = order.Car.Number,
                    CarModel = order.Car.Model.Name,
                    CarMark = order.Car.Model.Mark.Name,
                    StaffId = order.Staff.Id,
                    StaffFirstName = order.Staff.FirstName,
                    StaffLastName = order.Staff.LastName,
                    ParkingPlaceId = order.ParkingPlaceId,
                    ParkingPlaceNumber = order.ParkingPlace.Number
                }
                )
                .ToList();
        }
    }
}