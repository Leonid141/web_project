namespace AutoPro.Api.Models;

public class Booking
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public int CarId { get; set; }
    public int ServiceId { get; set; }
    public string Date { get; set; } = string.Empty;
    public string Time { get; set; } = string.Empty;
    public string Status { get; set; } = "pending";
    public int? MechanicId { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.Now;

    public User? User { get; set; }
    public Car? Car { get; set; }
    public Service? Service { get; set; }
    public Mechanic? Mechanic { get; set; }
}