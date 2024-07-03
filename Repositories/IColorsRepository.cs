using MyWebApi.Models;

namespace MyWebApi.Data.Repositories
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