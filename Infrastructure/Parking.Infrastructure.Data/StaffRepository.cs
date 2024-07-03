using Parking.Domain.Core;
using Parking.Domain.Interfaces;

namespace Parking.Infrastructure.Data
{
    public class StaffRepository : IStaffRepository
    {
        private readonly ApplicationDbContext _context;

        public StaffRepository(ApplicationDbContext applicationDbContext)
        {
            _context = applicationDbContext;
        }

        public Staff? GetById(int id)
        {
            return _context.Staff.Find(id);
        }

        public void Add(Staff staff)
        {
            _context.Staff.Add(staff);
            _context.SaveChanges();
        }

        public void Update(Staff staff)
        {
            _context.Staff.Update(staff);
            _context.SaveChanges();
        }

        public void Delete(Staff staff)
        {
            _context.Staff.Remove(staff);
            _context.SaveChanges();
        }

        public IEnumerable<Staff> GetAll()
        {
            return _context.Staff.ToList();
        }
    }
}