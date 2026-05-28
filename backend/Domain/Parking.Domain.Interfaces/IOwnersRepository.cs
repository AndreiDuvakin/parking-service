using Parking.Domain.Core;

namespace Parking.Domain.Interfaces
{
    public interface IOwnersRepository
    {
        Owner? GetById(int id);
        void Add(Owner owner);
        void Update(Owner owner);
        void Delete(Owner owner);
        IEnumerable<Owner> GetAll();
    }
}