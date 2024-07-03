using MyWebApi.Models;

namespace MyWebApi.Data.Repositories
{
    public interface IModelsRepository
    {
        Model? GetById(int id);
        void Add(Model model);
        void Update(Model model);
        void Delete(Model model);
        IEnumerable<Model> GetAll();
    }
}