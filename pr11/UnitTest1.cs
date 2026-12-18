using Xunit;

namespace Test_web_project
{
    public class AuthService
    {
        private List<(string email, string login, string password, string role)> _users = new();

        public (string login, string role, string password) Register(string email, string login, string password)
        {
            if (string.IsNullOrWhiteSpace(password) || password.Length < 6)
                throw new ArgumentException("Пароль должен быть не менее 6 символов");
            if (!email.Contains("@")) throw new ArgumentException();
            if (_users.Any(u => u.email == email)) throw new InvalidOperationException();

            var hashed = BCrypt.Net.BCrypt.HashPassword(password);
            _users.Add((email, login, hashed, "Client"));
            return (login, "Client", hashed);
        }

        public string? Login(string email, string password)
        {
            var user = _users.FirstOrDefault(u => u.email == email);
            if (user.password == default || !BCrypt.Net.BCrypt.Verify(password, user.password))
                return null;
            return user.login;
        }
    }

    public class BookingService
    {
        private List<(int id, int userId, string status)> _bookings = new();
        private int _nextId = 1;

        public string Create(int userId)
        {
            _bookings.Add((_nextId++, userId, "pending"));
            return "pending";
        }

        public List<int> GetBookings(int? userId = null)
        {
            if (userId.HasValue)
                return _bookings.Where(b => b.userId == userId.Value).Select(b => b.id).ToList();
            return _bookings.Select(b => b.id).ToList();
        }

        public string UpdateStatus(int id, string status)
        {
            var idx = _bookings.FindIndex(b => b.id == id);
            if (idx == -1) throw new KeyNotFoundException();
            _bookings[idx] = (_bookings[idx].id, _bookings[idx].userId, status);
            return status;
        }

        public int? GetById(int id) => _bookings.FirstOrDefault(b => b.id == id).id == 0 ? null : id;
    }

    public class ServicesService
    {
        private List<(int id, string title, string category)> _services = new();
        private int _nextId = 1;

        public void Add(string title, string category) => _services.Add((_nextId++, title, category));

        public List<string> GetAll(string? category = null, string? search = null)
        {
            IEnumerable<(int id, string title, string category)> result = _services;
            if (!string.IsNullOrEmpty(category)) result = result.Where(s => s.category == category);
            if (!string.IsNullOrEmpty(search)) result = result.Where(s => s.title.Contains(search));
            return result.Select(s => s.title).ToList();
        }

        public bool Exists(int id) => _services.Any(s => s.id == id);
    }

    public class MechanicsService
    {
        private List<string> _mechanics = new();
        public void Add(string name) => _mechanics.Add(name);
        public int Count() => _mechanics.Count;
    }



    public class AuthTests
    {
        [Fact]
        public void TC01_Register()
        {
            var auth = new AuthService();
            var result = auth.Register("user@example.com", "testuser", "123456");
            Assert.Equal("Client", result.role);
        }

        [Fact]
        public void TC02_Login()
        {
            var auth = new AuthService();
            auth.Register("user@example.com", "testuser", "123456");
            var result = auth.Login("user@example.com", "123456");
            Assert.NotNull(result);
        }

        [Fact]
        public void TC10_DuplicateEmail()
        {
            var auth = new AuthService();
            auth.Register("existing@example.com", "user1", "123456");
            Assert.Throws<InvalidOperationException>(() => auth.Register("existing@example.com", "user2", "123456"));
        }

        [Fact]
        public void TC11_ShortPassword()
        {
            var auth = new AuthService();
            Assert.Throws<ArgumentException>(() => auth.Register("test@example.com", "user", "123"));
        }

        [Fact]
        public void TC12_PasswordHashed()
        {
            var auth = new AuthService();
            var result = auth.Register("test@example.com", "user", "123456");
            Assert.NotEqual("123456", result.password);
        }
    }

    public class BookingTests
    {
        [Fact]
        public void TC05_CreateBooking()
        {
            var service = new BookingService();
            var result = service.Create(1);
            Assert.Equal("pending", result);
        }

        [Fact]
        public void TC06_UserBookings()
        {
            var service = new BookingService();
            service.Create(1);
            service.Create(1);
            service.Create(2);
            var result = service.GetBookings(userId: 1);
            Assert.Equal(2, result.Count);
        }

        [Fact]
        public void TC07_CancelBooking()
        {
            var service = new BookingService();
            service.Create(1);
            var result = service.UpdateStatus(1, "cancelled");
            Assert.Equal("cancelled", result);
        }

        [Fact]
        public void TC08_AllBookings()
        {
            var service = new BookingService();
            service.Create(1);
            service.Create(2);
            var result = service.GetBookings();
            Assert.Equal(2, result.Count);
        }

        [Fact]
        public void TC09_ConfirmBooking()
        {
            var service = new BookingService();
            service.Create(1);
            var result = service.UpdateStatus(1, "confirmed");
            Assert.Equal("confirmed", result);
        }

        [Fact]
        public void TC15_NotFound()
        {
            var service = new BookingService();
            var result = service.GetById(999);
            Assert.Null(result);
        }
    }

    public class ServiceTests
    {
        [Fact]
        public void TC03_FilterByCategory()
        {
            var service = new ServicesService();
            service.Add("Замена масла", "maintenance");
            service.Add("Диагностика", "diagnostics");
            service.Add("Шиномонтаж", "maintenance");
            var result = service.GetAll(category: "maintenance");
            Assert.Equal(2, result.Count);
        }

        [Fact]
        public void TC04_Search()
        {
            var service = new ServicesService();
            service.Add("Замена масла", "maintenance");
            service.Add("Диагностика", "diagnostics");
            var result = service.GetAll(search: "масла");
            Assert.Single(result);
        }

        [Fact]
        public void TC14_GetById()
        {
            var service = new ServicesService();
            service.Add("Замена масла", "maintenance");
            Assert.True(service.Exists(1));
        }
    }

    public class MechanicTests
    {
        [Fact]
        public void TC13_GetAll()
        {
            var service = new MechanicsService();
            service.Add("Виктор");
            service.Add("Роман");
            Assert.Equal(2, service.Count());
        }
    }
}