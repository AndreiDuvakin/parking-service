using MyWebApi.Models;

namespace MyWebApi.Data.Repositories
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