using Microsoft.EntityFrameworkCore;
using Parking.Domain.Core;
using Parking.Domain.DTO;
using Parking.Domain.Interfaces;

namespace Parking.Infrastructure.Data
{
    public class CarsRepository : ICarsRepository
    {
        private readonly ApplicationDbContext _context;

        public CarsRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public Car? GetById(int id)
        {
            return _context.Cars.Find(id);
        }

        public void Add(Car car)
        {
            _context.Cars.Add(car);
            _context.SaveChanges();
        }

        public void Update(Car car)
        {
            _context.Cars.Update(car);
            _context.SaveChanges();
        }

        public void Delete(Car car)
        {
            _context.Cars.Remove(car);
            _context.SaveChanges();
        }

        public IEnumerable<CarGetDto> GetAll()
        {
            var cars = _context.Cars
                .Include(c => c.Color)
                .Include(c => c.Owner)
                .Include(c => c.Model)
                    .ThenInclude(m => m.Mark) // Включение связанных данных о марке
                .Include(c => c.Orders)
                .Select(car => new CarGetDto
                {
                    Id = car.Id,
                    Number = car.Number,
                    ColorId = car.ColorId,
                    ColorName = car.Color.Name,
                    OwnerId = car.OwnerId,
                    OwnerFirstName = car.Owner.FirstName,
                    OwnerLastName = car.Owner.LastName,
                    OwnerPhone = car.Owner.Phone,
                    ModelId = car.ModelId,
                    ModelName = car.Model.Name,
                    ModelYear = car.Model.Year,
                    IsElectric = car.Model.IsElectric,
                    OrderIds = car.Orders.Select(o => o.Id).ToList(),
                    MarkName = car.Model.Mark.Name // Заполнение названия марки
                })
                .ToList();

            return cars;
        }

    }
}