using Parking.Domain.Models;

namespace Parking.Repositories
{
    public interface IFloorsRepository
    {
        Floor? GetById(int id);
        void Add(Floor floor);
        void Update(Floor floor);
        void Delete(Floor floor);
        IEnumerable<Floor> GetAll();
    }
}