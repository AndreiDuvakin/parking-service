using Parking.Domain.Core;
using Parking.Domain.Interfaces;

namespace Parking.Infrastructure.Data
{
    public class OwnersRepository : IOwnersRepository
    {
        private readonly ApplicationDbContext _context;

        public OwnersRepository(ApplicationDbContext applicationDbContext)
        {
            _context = applicationDbContext;
        }

        public Owner? GetById(int id)
        {
            return _context.Owners.Find(id);
        }

        public void Add(Owner Owner)
        {
            _context.Owners.Add(Owner);
            _context.SaveChanges();
        }

        public void Update(Owner Owner)
        {
            _context.Owners.Update(Owner);
            _context.SaveChanges();
        }

        public void Delete(Owner Owner)
        {
            _context.Owners.Remove(Owner);
            _context.SaveChanges();
        }

        public IEnumerable<Owner> GetAll()
        {
            return _context.Owners.ToList();
        }
    }
}