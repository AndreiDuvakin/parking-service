using MyWebApi.Models;

namespace MyWebApi.Data.Repositories
{
    public interface IParkingPlacesRepository
    {
        ParkingPlace? GetById(int id);
        void Add(ParkingPlace parkingPlace);
        void Update(ParkingPlace parkingPlace);
        void Delete(ParkingPlace parkingPlace);
        IEnumerable<ParkingPlace> GetAll();
    }
}