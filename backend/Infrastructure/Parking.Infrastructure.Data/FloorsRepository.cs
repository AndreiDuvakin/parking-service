using Parking.Domain.Core;
using Parking.Domain.Interfaces;

namespace Parking.Infrastructure.Data
{
    public class FloorsRepository : IFloorsRepository
    {
        private readonly ApplicationDbContext _context;

        public FloorsRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public Floor? GetById(int id)
        {
            return _context.Floors.Find(id);
        }

        public void Add(Floor floor)
        {
            _context.Floors.Add(floor);
            _context.SaveChanges();
        }

        public void Update(Floor floor)
        {
            _context.Floors.Update(floor);
            _context.SaveChanges();
        }

        public void Delete(Floor floor)
        {
            _context.Floors.Remove(floor);
            _context.SaveChanges();
        }

        public IEnumerable<Floor> GetAll()
        {
            return _context.Floors.ToList();
        }
    }
}