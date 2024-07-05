using Microsoft.EntityFrameworkCore;
using Parking.Domain.Core;
using Parking.Domain.Interfaces;

namespace Parking.Infrastructure.Data
{
    public class CarsRepository : ICarsRepository
    {
        private readonly ApplicationDbContext _context;

        public CarsRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public Car? GetById(int id)
        {
            return _context.Cars.Find(id);
        }

        public void Add(Car car)
        {
            _context.Cars.Add(car);
            _context.SaveChanges();
        }

        public void Update(Car car)
        {
            _context.Cars.Update(car);
            _context.SaveChanges();
        }

        public void Delete(Car car)
        {
            _context.Cars.Remove(car);
            _context.SaveChanges();
        }

        public IEnumerable<Car> GetAll()
        {
            return _context.Cars
                .Include(c => c.Color)
                .Include(c => c.Owner)
                .Include(c => c.Model)
                .ThenInclude(m => m.Mark)
                .Include(c => c.Orders)
                .ToList();
        }
    }
}