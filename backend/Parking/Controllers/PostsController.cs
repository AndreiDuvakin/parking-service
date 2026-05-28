using Parking.Domain.Core;
using Microsoft.AspNetCore.Mvc;
using Parking.Domain.Interfaces;

namespace Parking.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PostsController : ControllerBase
    {
        private readonly IPostsRepository _postsRepository;

        public PostsController(IPostsRepository postsRepository)
        {
            _postsRepository = postsRepository;
        }

        // GET: api/posts
        [HttpGet]
        public IActionResult GetAllPosts()
        {
            var posts = _postsRepository.GetAll();
            return Ok(posts);
        }

        // GET: api/posts/{id}
        [HttpGet("{id}")]
        public IActionResult GetPostById(int id)
        {
            var post = _postsRepository.GetById(id);
            if (post == null)
            {
                return NotFound();
            }
            return Ok(post);
        }

        // POST: api/posts
        [HttpPost]
        public IActionResult CreatePost([FromBody] Post post)
        {
            if (post == null)
            {
                return BadRequest();
            }

            _postsRepository.Add(post);
            return CreatedAtAction(nameof(GetPostById), new { id = post.Id }, post);
        }

        // PUT: api/posts/{id}
        [HttpPut("{id}")]
        public IActionResult UpdatePost(int id, [FromBody] Post post)
        {
            if (post == null || post.Id != id)
            {
                return BadRequest();
            }

            var existingPost = _postsRepository.GetById(id);
            if (existingPost == null)
            {
                return NotFound();
            }

            existingPost.Name = post.Name;

            _postsRepository.Update(existingPost);
            return NoContent();
        }

        // DELETE: api/posts/{id}
        [HttpDelete("{id}")]
        public IActionResult DeletePost(int id)
        {
            var post = _postsRepository.GetById(id);
            if (post == null)
            {
                return NotFound();
            }

            _postsRepository.Delete(post);
            return NoContent();
        }
    }
}
