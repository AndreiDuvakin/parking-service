using MyWebApi.Models;

namespace MyWebApi.Data.Repositories
{
    public interface IOrdersRepository
    {
        Order? GetById(int id);
        void Add(Order order);
        void Update(Order order);
        void Delete(Order order);
        IEnumerable<Order> GetAll();
    }
}