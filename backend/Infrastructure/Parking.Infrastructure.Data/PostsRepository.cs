using Parking.Domain.Core;
using Parking.Domain.Interfaces;

namespace Parking.Infrastructure.Data
{
    public class PostsRepository : IPostsRepository
    {
        private readonly ApplicationDbContext _context;

        public PostsRepository(ApplicationDbContext applicationDbContext)
        {
            _context = applicationDbContext;
        }

        public Post? GetById(int id)
        {
            return _context.Posts.Find(id);
        }

        public void Add(Post Post)
        {
            _context.Posts.Add(Post);
            _context.SaveChanges();
        }

        public void Update(Post Post)
        {
            _context.Posts.Update(Post);
            _context.SaveChanges();
        }

        public void Delete(Post Post)
        {
            _context.Posts.Remove(Post);
            _context.SaveChanges();
        }

        public IEnumerable<Post> GetAll()
        {
            return _context.Posts.ToList();
        }
    }
}