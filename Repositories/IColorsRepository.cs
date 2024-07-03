using Parking.Domain.Models;

namespace Parking.Repositories
{
	public interface IColorsRepository
	{
		Color? GetById(int id);
		void Add(Color color);
		void Update(Color color);
		void Delete(Color color);
		IEnumerable<Color> GetAll();
	}
}