using System.Text.Json.Serialization;
namespace AutoPro.Api.Models;

public class User
{
    public int Id { get; set; }
    public string Email { get; set; } = string.Empty;
    public string Login { get; set; } = string.Empty;

    [JsonIgnore]
    public string Password { get; set; } = string.Empty;
    public string Role { get; set; } = "Client";

    [JsonIgnore]
    public List<Car> Cars { get; set; } = new();
}