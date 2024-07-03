using Parking.Domain.Core;
using Parking.Domain.Interfaces;

namespace Parking.Infrastructure.Data
{
    public class ParkingPlacesRepository : IParkingPlacesRepository
    {
        private readonly ApplicationDbContext _context;

        public ParkingPlacesRepository(ApplicationDbContext applicationDbContext)
        {
            _context = applicationDbContext;
        }

        public ParkingPlace? GetById(int id)
        {
            return _context.ParkingPlaces.Find(id);
        }

        public void Add(ParkingPlace ParkingPlace)
        {
            _context.ParkingPlaces.Add(ParkingPlace);
            _context.SaveChanges();
        }

        public void Update(ParkingPlace ParkingPlace)
        {
            _context.ParkingPlaces.Update(ParkingPlace);
            _context.SaveChanges();
        }

        public void Delete(ParkingPlace ParkingPlace)
        {
            _context.ParkingPlaces.Remove(ParkingPlace);
            _context.SaveChanges();
        }

        public IEnumerable<ParkingPlace> GetAll()
        {
            return _context.ParkingPlaces.ToList();
        }
    }
}