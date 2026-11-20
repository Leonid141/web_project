using System.Text.Json.Serialization;
namespace AutoPro.Api.Models;

public class Car
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public string Brand { get; set; } = string.Empty;
    public string Model { get; set; } = string.Empty;
    public int Year { get; set; }
    public string Plate { get; set; } = string.Empty;
    public string Specs { get; set; } = string.Empty;

    [JsonIgnore]
    public User? User { get; set; }
}