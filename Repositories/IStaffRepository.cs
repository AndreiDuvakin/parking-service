using MyWebApi.Models;

namespace MyWebApi.Data.Repositories
{
    public interface IStaffRepository
    {
        Staff? GetById(int id);
        void Add(Staff staff);
        void Update(Staff staff);
        void Delete(Staff staff);
        IEnumerable<Staff> GetAll();
    }
}