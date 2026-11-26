using Microsoft.EntityFrameworkCore;
using AutoPro.Api.Data;
using AutoPro.Api.Models;

AppContext.SetSwitch("Npgsql.EnableLegacyTimestampBehavior", true);

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new Microsoft.OpenApi.Models.OpenApiInfo
    {
        Title = "AutoPro Service API",
        Version = "v1",
        Description = "API для системы управления автосервисом AutoPro"
    });
});

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql("Host=localhost;Port=5432;Database=autopro;Username=postgres;Password=postgres"));

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "AutoPro Service API V1");
        c.RoutePrefix = "swagger";
    });
}

app.UseHttpsRedirection();
app.UseCors();
app.MapControllers();

using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();

    // if (!context.Users.Any())
    // {
    //     context.Users.AddRange(
    //         new User { Id = 1, Email = "anton@example.com", Login = "Антон Петров", Password = "123456", Role = "Client" },
    //         new User { Id = 2, Email = "artem@example.com", Login = "Артем Соколов", Password = "123456", Role = "Client" },
    //         new User { Id = 3, Email = "elena@example.com", Login = "Елена Новикова", Password = "123456", Role = "Client" },
    //         new User { Id = 4, Email = "andrey.popov@example.com", Login = "Андрей Попов", Password = "123456", Role = "Client" }
    //     );
    //     await context.SaveChangesAsync();
    // }

    // if (!context.Cars.Any())
    // {
    //     context.Cars.AddRange(
    //         new Car { Id = 1, UserId = 1, Brand = "Toyota", Model = "Camry", Year = 2019, Plate = "А543ВМ 197", Specs = "Серебристый • 4-цилиндра объем 2,5 л" },
    //         new Car { Id = 2, UserId = 2, Brand = "Renault", Model = "Logan", Year = 2020, Plate = "В221КР 199", Specs = "Белый • 1.6 л" },
    //         new Car { Id = 3, UserId = 3, Brand = "Honda", Model = "Civic", Year = 2018, Plate = "Е141КН 197", Specs = "Матово-черный • 1.5 л EcoBoost" },
    //         new Car { Id = 4, UserId = 4, Brand = "BMW", Model = "X5", Year = 2021, Plate = "М777ММ 77", Specs = "Черный • 3.0 л турбо" }
    //     );
    //     await context.SaveChangesAsync();
    // }

    // if (!context.Services.Any())
    // {
    //     context.Services.AddRange(
    //         new Service { Id = 1, Title = "Компьютерное диагностическое сканирование", Description = "Полное электронное сканирование автомобильных систем с анализом показаний ошибок.", Category = "ДИАГНОСТИКА ДВИГАТЕЛЯ", Duration = "45 минут", Price = "4000 - 6000 ₽", Keywords = "диагностика, сканер, ошибки, двигатель" },
    //         new Service { Id = 2, Title = "Замена передних тормозных колодок", Description = "Новые керамические тормозные колодки премиум-класса с системой очистки суппортов.", Category = "ТОРМОЗА И РОТОРЫ", Duration = "1.5 часа", Price = "6500 - 10000 ₽", Keywords = "тормоза, колодки, замена, суппорт" },
    //         new Service { Id = 3, Title = "Лазерная регулировка с 4 колесами", Description = "Точная оптическая калибровка схождения колеса, ролика и развала.", Category = "ШИНЫ И РЕГУЛИРОВКА", Duration = "1 час", Price = "5000 - 7500 ₽", Keywords = "шины, колеса, развал, схождение" },
    //         new Service { Id = 4, Title = "Промывка и замена синтетического масла", Description = "Замена масляного фильтра и обновление масла премиум-класса.", Category = "ДИАГНОСТИКА ДВИГАТЕЛЯ", Duration = "30 минут", Price = "3500 - 6500 ₽", Keywords = "масло, замена, фильтр" },
    //         new Service { Id = 5, Title = "Диагностика и установка аккумулятора", Description = "Нагрузочное испытание аккумулятора и очистка клемм.", Category = "СИСТЕМЫ ЭЛЕКТРИКИ", Duration = "45 минут", Price = "7500 - 12000 ₽", Keywords = "аккумулятор, электрика" },
    //         new Service { Id = 6, Title = "Заправка газом кондиционера", Description = "Удаление влаги из системы и точная заправка хладагентом.", Category = "СИСТЕМЫ ЭЛЕКТРИКИ", Duration = "1 час", Price = "5500 - 9000 ₽", Keywords = "кондиционер, газ" }
    //     );
    //     await context.SaveChangesAsync();
    // }

    // if (!context.Mechanics.Any())
    // {
    //     context.Mechanics.AddRange(
    //         new Mechanic { Id = 1, Name = "Виктор Громов", Specialty = "Двигатель и тормоза" },
    //         new Mechanic { Id = 2, Name = "Роман Зайцев", Specialty = "Масло и фильтры" },
    //         new Mechanic { Id = 3, Name = "Евгений Фролов", Specialty = "Шины и регулировка" }
    //     );
    //     await context.SaveChangesAsync();
    // }

    // if (!context.Bookings.Any())
    // {
    //     context.Bookings.AddRange(
    //         new Booking { Id = 1, UserId = 2, CarId = 1, ServiceId = 2, Date = "17.06.2026", Time = "13:30", Status = "confirmed", MechanicId = 1 },
    //         new Booking { Id = 2, UserId = 3, CarId = 3, ServiceId = 4, Date = "17.06.2026", Time = "11:00", Status = "pending", MechanicId = 2 },
    //         new Booking { Id = 3, UserId = 4, CarId = 2, ServiceId = 3, Date = "18.06.2026", Time = "13:30", Status = "confirmed", MechanicId = 3 }
    //     );
    //     await context.SaveChangesAsync();
    // }
}

app.Run();