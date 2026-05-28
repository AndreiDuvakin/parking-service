using Parking.Domain.Core;
using Parking.Domain.Interfaces;

namespace Parking.Infrastructure.Data
{
	public class MarksRepository : IMarksRepository
	{
		private readonly ApplicationDbContext _context;

		public MarksRepository(ApplicationDbContext context)
		{
			_context = context;
		}

		public Mark? GetById(int id)
		{
			return _context.Marks.Find(id);
		}

		public void Add(Mark mark)
		{
			_context.Marks.Add(mark);
			_context.SaveChanges();
		}

		public void Update(Mark mark)
		{
			_context.Marks.Update(mark);
			_context.SaveChanges();
		}

		public void Delete(Mark mark)
		{
			_context.Marks.Remove(mark);
			_context.SaveChanges();
		}

		public IEnumerable<Mark> GetAll()
		{
			return _context.Marks.ToList();
		}
	}
}