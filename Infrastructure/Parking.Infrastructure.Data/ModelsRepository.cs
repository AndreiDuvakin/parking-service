using Parking.Domain.Core;
using Parking.Domain.Interfaces;

namespace Parking.Infrastructure.Data
{
    public class ModelsRepository : IModelsRepository
    {
        private readonly ApplicationDbContext _context;

        public ModelsRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public Model? GetById(int id)
        {
            return _context.Models.Find(id);
        }

        public void Add(Model model)
        {
            _context.Models.Add(model);
            _context.SaveChanges();
        }

        public void Update(Model model)
        {
            _context.Models.Update(model);
            _context.SaveChanges();
        }

        public void Delete(Model model)
        {
            _context.Models.Remove(model);
            _context.SaveChanges();
        }

        public IEnumerable<Model> GetAll()
        {
            return _context.Models.ToList();
        }
    }
}