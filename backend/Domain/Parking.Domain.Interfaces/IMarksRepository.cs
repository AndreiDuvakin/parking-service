using Parking.Domain.Core;

namespace Parking.Domain.Interfaces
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