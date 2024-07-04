using Parking.Application.Interfaces;
using Parking.Domain.Core;
using Parking.Infrastructure.Data;
using System.Linq;

namespace Parking.Infrastructure.Business
{
    public class StaffBusiness : IStaffBusiness
    {
        private readonly ApplicationDbContext _context;

        public StaffBusiness(ApplicationDbContext applicationDbContext)
        {
            _context = applicationDbContext;
        }
        public Staff? Login(string login, string password)
        {
            return _context.Staff.FirstOrDefault(s =>
                s.Login == login && s.Password == password
            );
        }
    }
}
