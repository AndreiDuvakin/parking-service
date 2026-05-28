using Parking.Domain.Core;
using Parking.Domain.DTO;

namespace Parking.Domain.Interfaces
{
    public interface IParkingPlacesRepository
    {
        ParkingPlace? GetById(int id);
        void Add(ParkingPlace parkingPlace);
        void Update(ParkingPlace parkingPlace);
        void Delete(ParkingPlace parkingPlace);
        IEnumerable<ParkingPlaceGetDto> GetAll();
    }
}