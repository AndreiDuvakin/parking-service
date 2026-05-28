using Parking.Domain.Core;

namespace Parking.Application.Interfaces
{
    public interface IStaffBusiness
    {
        public Staff? Login(string login, string password);
    }
}
