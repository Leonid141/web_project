using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AutoPro.Api.Data;
using AutoPro.Api.Models;

namespace AutoPro.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BookingsController : ControllerBase
{
    private readonly AppDbContext _context;

    public BookingsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Booking>>> GetBookings([FromQuery] int? userId)
    {
    var query = _context.Bookings
        .Include(b => b.User)
        .Include(b => b.Car)
        .Include(b => b.Service)
        .Include(b => b.Mechanic)
        .AsQueryable();

    if (userId.HasValue)
    {
        query = query.Where(b => b.UserId == userId.Value);
    }

    return Ok(await query.ToListAsync());
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Booking>> GetBooking(int id)
    {
    var booking = await _context.Bookings
        .Include(b => b.User)
        .Include(b => b.Car)
        .Include(b => b.Service)
        .Include(b => b.Mechanic)
        .FirstOrDefaultAsync(b => b.Id == id);

    if (booking == null)
    {
        return NotFound(new { message = "Бронирование не найдено" });
    }

    return Ok(booking);
    }

    [HttpPost]
    public async Task<ActionResult<Booking>> CreateBooking(Booking booking)
    {
        booking.CreatedAt = DateTime.Now;
        booking.Status = "pending";

        _context.Bookings.Add(booking);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetBooking), new { id = booking.Id }, booking);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateBooking(int id, Booking booking)
    {
        if (id != booking.Id)
        {
            return BadRequest(new { message = "ID в URL не совпадает с ID в теле запроса" });
        }

        _context.Entry(booking).State = EntityState.Modified;
        await _context.SaveChangesAsync();

        return NoContent();
    }

    [HttpPatch("{id}/status")]
    public async Task<IActionResult> UpdateBookingStatus(int id, [FromBody] StatusUpdateDto statusDto)
    {
        var booking = await _context.Bookings.FindAsync(id);
        if (booking == null)
        {
            return NotFound(new { message = "Бронирование не найдено" });
        }

        var validStatuses = new[] { "pending", "confirmed", "cancelled" };
        if (!validStatuses.Contains(statusDto.Status))
        {
            return BadRequest(new { message = "Недопустимый статус. Допустимые: pending, confirmed, cancelled" });
        }

        booking.Status = statusDto.Status;
        await _context.SaveChangesAsync();

        return Ok(booking);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteBooking(int id)
    {
        var booking = await _context.Bookings.FindAsync(id);
        if (booking == null)
        {
            return NotFound(new { message = "Бронирование не найдено" });
        }

        _context.Bookings.Remove(booking);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}

public class StatusUpdateDto
{
    public string Status { get; set; } = string.Empty;
}