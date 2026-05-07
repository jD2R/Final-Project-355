
using backend.Data;
using backend.Models;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace backend.Services
{
    public class ChallengeSQLite(ChallengeContext context) : IChallengeStorage
    {
        private readonly ChallengeContext _context = context;

        public List<Challenge>? GetChallenges()
        {
            return [.. _context.Challenges];
        }

        public Challenge? GetChallenge(int id)
        {
            Challenge? target = _context.Challenges.FirstOrDefault(c => c.Id == id);
            if (target != null)
            {
                return target;
            }
            else
            {
                return null;
            }
        }

        public async Task<Challenge> AddChallenge(Challenge input)
        {
            try
            {
                _context.Challenges.Add(input);
                await _context.SaveChangesAsync();
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error adding challenge: {ex.Message}");
            }
            return input;
        }

        public async Task<bool> DeleteChallenge(int id)
        {
            try
            {
                Challenge? challengeToRemove = GetChallenge(id);
                if (challengeToRemove != null)
                {
                    _context.Challenges.Remove(challengeToRemove);
                    await _context.SaveChangesAsync();
                    return true;
                }
                return false;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error adding challenge: {ex.Message}");
                return false;
            }
        }

        public async Task<Challenge> UpdateChallenge(Challenge input)
        {
            Challenge? existingChallenge = GetChallenge(input.Id);
            if (existingChallenge != null)
            {
                existingChallenge.Name = input.Name;
                existingChallenge.Description = input.Description;
                existingChallenge.Difficulty = input.Difficulty;
                existingChallenge.Tags = input.Tags;
                await _context.SaveChangesAsync();

                return existingChallenge;
            }
            else
            {
                Console.WriteLine($"Error updating challenge: Challenge with ID {input.Id} not found");
                return input;
            }
        }
    }
}
