
using backend.Models;

namespace backend.Services
{
    public interface IChallengeStorage
    {
        List<Challenge>? GetChallenges();
        Challenge? GetChallenge(int id);
        Task<Challenge> AddChallenge(Challenge input);
        Task<Challenge> UpdateChallenge(Challenge input);
        Task<bool> DeleteChallenge(int id);
    }
}
