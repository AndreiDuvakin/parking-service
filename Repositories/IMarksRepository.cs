using Parking.Domain.Models;

namespace Parking.Repositories
{
    public interface IMarksRepository
    {
        Mark? GetById(int id);
        void Add(Mark mark);
        void Update(Mark mark);
        void Delete(Mark mark);
        IEnumerable<Mark> GetAll();
    }
}