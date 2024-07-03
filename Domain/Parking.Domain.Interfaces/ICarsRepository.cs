using Parking.Domain.Core;

namespace Parking.Domain.Interfaces
{
    public interface ICarsRepository
    {
        Car? GetById(int id);
        void Add(Car car);
        void Update(Car car);
        void Delete(Car car);
        IEnumerable<Car> GetAll();
    }
}