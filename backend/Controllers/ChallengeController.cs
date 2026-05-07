
using backend.Data;
using backend.Models;
using backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ChallengeController(ChallengeContext context, IChallengeStorage challengeStorage) : ControllerBase
    {

        private readonly ChallengeContext _context = context;
        private readonly IChallengeStorage _challengeStorage = challengeStorage;

        [Authorize]
        [HttpGet]
        public IActionResult GetChallenges(string? name, string? description, int? difficulty, string[]? tags)
        {
            List<Challenge>? output = _challengeStorage.GetChallenges();

            if (output != null)
            {
                // Filter based on difficulty or tags
                if (difficulty != null)
                {
                    output = [.. output.Where(c => c.Difficulty.Equals(difficulty))];
                }
                if (tags != null)
                {
                    for (int i = 0; i < tags.Length; i++)
                    {
                        string tag = tags[i];
                        output = [.. output.Where(c => c.Tags.Contains(tag))];
                    }
                }
            }

            return Ok(output);
        }

        [Authorize]
        [HttpGet("{id}")]
        public IActionResult GetChallenge(int id)
        {
            return Ok(_challengeStorage.GetChallenge(id));
        }

        [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<IActionResult> AddChallenge(Challenge input)
        {
            Challenge addedChallenge = await _challengeStorage.AddChallenge(input);
            return CreatedAtAction(nameof(GetChallenge), new { id = addedChallenge.Id }, addedChallenge);
        }

        [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateChallenge(Challenge newChallenge)
        {
            Challenge updatedChallenge = await _challengeStorage.UpdateChallenge(newChallenge);
            return Ok(updatedChallenge);
        }

        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteChallenge(int id)
        {
            if (await _challengeStorage.DeleteChallenge(id))
            {
                return NoContent();
            }
            return NotFound();
        }
    }
}
