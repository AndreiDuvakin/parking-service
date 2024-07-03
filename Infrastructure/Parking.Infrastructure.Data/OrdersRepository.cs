using Parking.Domain.Core;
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

        public IEnumerable<Order> GetAll()
        {
            return _context.Orders.ToList();
        }
    }
}