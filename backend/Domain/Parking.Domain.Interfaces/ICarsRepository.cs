using Parking.Domain.Core;
using Parking.Domain.DTO;

namespace Parking.Domain.Interfaces
{
    public interface ICarsRepository
    {
        Car? GetById(int id);
        void Add(Car car);
        void Update(Car car);
        void Delete(Car car);
        IEnumerable<CarGetDto> GetAll();
    }
}