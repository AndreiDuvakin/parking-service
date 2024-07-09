using Parking.Domain.Core;
using Parking.Domain.Interfaces;
using Parking.Domain.DTO;
using Microsoft.EntityFrameworkCore;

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

        public IEnumerable<ModelDto> GetAll()
        {
            return _context.Models
                .Include(m => m.Mark)
                .Select(model => new ModelDto
                {
                    Id = model.Id,
                    Name = model.Name,
                    Year = model.Year,
                    MarkId = model.MarkId,
                    MarkName = model.Mark.Name,
                    IsElectric = model.IsElectric,
                });
        }
    }
}