using Parking.Domain.Models;

namespace Parking.Repositories
{
    public interface IPostsRepository
    {
        Post? GetById(int id);
        void Add(Post post);
        void Update(Post post);
        void Delete(Post post);
        IEnumerable<Post> GetAll();
    }
}