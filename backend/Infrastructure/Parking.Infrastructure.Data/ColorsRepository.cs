using Parking.Domain.Core;
using Parking.Domain.Interfaces;

namespace Parking.Infrastructure.Data
{
    public class ColorsRepository : IColorsRepository
    {
        private readonly ApplicationDbContext _context;

        public ColorsRepository(ApplicationDbContext context)
        {
            _context = context;
        }
        
        public Color? GetById(int id)
        {
            return _context.Colors.Find(id);
        }

        public void Add(Color color)
        {
            _context.Colors.Add(color);
            _context.SaveChanges();
        }

        public void Update(Color color)
        {
            _context.Colors.Update(color);
            _context.SaveChanges();
        }

        public void Delete(Color color)
        {
            _context.Colors.Remove(color);
            _context.SaveChanges();
        }

        public IEnumerable<Color> GetAll()
        {
            return _context.Colors.ToList();
        }
    }
}