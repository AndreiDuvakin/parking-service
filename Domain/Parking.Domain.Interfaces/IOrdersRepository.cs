using Parking.Domain.Core;
using Parking.Domain.DTO;

namespace Parking.Domain.Interfaces
{
    public interface IOrdersRepository
    {
        Order? GetById(int id);
        void Add(Order order);
        void Update(Order order);
        void Delete(Order order);
        IEnumerable<OrderGetDto> GetAll();
    }
}