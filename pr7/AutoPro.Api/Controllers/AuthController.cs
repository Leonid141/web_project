using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AutoPro.Api.Data;
using AutoPro.Api.Models;

namespace AutoPro.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _context;

    public AuthController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost("register")]
    public async Task<ActionResult<User>> Register([FromBody] RegisterDto dto)
    {
        if (await _context.Users.AnyAsync(u => u.Email == dto.Email))
        {
            return BadRequest(new { message = "Пользователь с таким email уже существует" });
        }

        var user = new User
        {
            Email = dto.Email,
            Login = dto.Login,
            Password = dto.Password,
            Role = "Client"
        };

        _context.Users.Add(user);
        await _context.SaveChangesAsync();

        return Ok(new { id = user.Id, email = user.Email, login = user.Login });
    }

    [HttpPost("login")]
    public async Task<ActionResult<object>> Login([FromBody] LoginDto dto)
    {
        var user = await _context.Users.FirstOrDefaultAsync(u => 
            u.Email == dto.Email && u.Password == dto.Password);

        if (user == null)
        {
            return Unauthorized(new { message = "Неверный email или пароль" });
        }

        return Ok(new { 
            id = user.Id, 
            email = user.Email, 
            login = user.Login, 
            role = user.Role 
        });
    }
}

public class RegisterDto
{
    public string Email { get; set; } = string.Empty;
    public string Login { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}

public class LoginDto
{
    public string Email { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}