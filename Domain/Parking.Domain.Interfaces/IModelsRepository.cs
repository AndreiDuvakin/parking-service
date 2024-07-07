using Parking.Domain.Core;
using Parking.Domain.DTO;

namespace Parking.Domain.Interfaces
{
    public interface IModelsRepository
    {
        Model? GetById(int id);
        void Add(Model model);
        void Update(Model model);
        void Delete(Model model);
        IEnumerable<ModelDto> GetAll();
    }
}