
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using backend.Data;
using backend.Models;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography.X509Certificates;
using System.Text;

namespace backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LoginController(IConfiguration configuration, ChallengeContext context, IPasswordHasher<RegistrationDTO> phash) : ControllerBase
    {
        private readonly IConfiguration _configuration = configuration;
        private readonly ChallengeContext _context = context;
        private readonly IPasswordHasher<RegistrationDTO> _passwordHasher = phash;

        [HttpPost]
        public IActionResult Login(LoginDTO userCreds)
        {
            // look for the user
            backend.Models.User? userToLogIn = _context.Users.FirstOrDefault(u => u.Username.ToLower() == userCreds.Username.ToLower());
            if (userToLogIn == null)
            {
                return Unauthorized(new { message = "Invalid username or password" });
            }
            // Verify the password against the hash
            PasswordVerificationResult verificationResult =
                _passwordHasher.VerifyHashedPassword(new RegistrationDTO(), userToLogIn.PasswordHash, userCreds.Password);
            if (verificationResult == PasswordVerificationResult.Failed)
            {
                return Unauthorized(new { message = "Invalid username or password" });
            }
            // Return the user object with a token
            string role = userToLogIn.IsAdmin ? "Admin" : "Student";
            Claim[] claims = new Claim[]
            {
                new Claim(ClaimTypes.Role, role),
                new Claim(ClaimTypes.Name, userCreds.Username)
            };

            // need to add the key to our token
            SymmetricSecurityKey key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["Jwt:Key"]!));
            SigningCredentials creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            JwtSecurityToken token = new JwtSecurityToken(
                issuer: _configuration["Jwt:issuer"],
                audience: _configuration["Jwt:Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddDays(7),
                signingCredentials: creds
                );

            string tokenToReturn = new JwtSecurityTokenHandler().WriteToken(token);
            userToLogIn.Token = tokenToReturn;
            return Ok(userToLogIn);
        }

        [HttpPost("/register")]
        public IActionResult RegisterUser(RegistrationDTO registerUserDTO)
        {
            // check if the user exists
            backend.Models.User? existingUser = _context.Users.FirstOrDefault(u => u.Username == registerUserDTO.Username);
            if (existingUser != null)
            {
                return Conflict("Cannot register user.");
            }
            // hash the password
            string hashedPassword = _passwordHasher.HashPassword(registerUserDTO, registerUserDTO.Password ?? "");
            // create a new user object
            backend.Models.User newUser = new()
            {
                Username = registerUserDTO.Username ?? "",
                PasswordHash = hashedPassword,
                Email = registerUserDTO.Email,
                FirstName = registerUserDTO.FirstName,
                LastName = registerUserDTO.LastName,
                IsActive = true,
                IsAdmin = registerUserDTO.IsAdmin
            };
            try
            {
                _context.Users.Add(newUser);
                _context.SaveChanges();
            }
            catch
            {
                return StatusCode(500, new { message = "Could not register user" });
            }

            return Ok();
        }
    }
}
