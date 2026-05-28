using Parking.Domain.Core;

namespace Parking.Domain.Interfaces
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