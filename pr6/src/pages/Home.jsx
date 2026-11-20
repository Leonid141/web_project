import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { homeServices, steps } from '../data/home';

function Home() {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/services?search=${encodeURIComponent(searchText)}`);
  };

  return (
    <main>
      <section className="hero text-center py-5">
        <div className="container">
          <p className="badge text-brand d-inline-block mb-3">
            ПРОФЕССИОНАЛЬНЫЙ УХОД ЗА АВТОМОБИЛЕМ • 5-ЗВЁЗДОЧНЫЙ СЕРВИС
          </p>
          <h1 className="fw-bold mb-4">Удобное бронирование автосервиса у вас под рукой</h1>
          <p className="mb-4">
            Выбирайте сертифицированных механиков премиум-класса, прозрачные цены и мгновенное 
            планирование. Поддерживайте максимальную производительность вашего автомобиля.
          </p>

          <form onSubmit={handleSearch} className="search-form d-flex align-items-center bg-white rounded-3 p-2 mx-auto" style={{maxWidth: '700px'}}>
            <span className="search-icon px-3">🔍</span>
            <input
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="form-control border-0 flex-grow-1"
              placeholder="В каком сервисном обслуживании нуждается ваш автомобиль? (например, замена масла...)"
            />
            <button type="submit" className="btn btn-primary ms-2">Поиск по каталогу</button>
          </form>
        </div>
      </section>

      <section className="services py-5">
        <div className="container">
          <p className="subtitle text-uppercase fw-bold text-brand mb-3" style={{fontSize: '0.8rem', letterSpacing: '0.15em'}}>
            СЕРТИФИЦИРОВАННЫЙ РЕМОНТ АВТОМОБИЛЕЙ
          </p>
          <h2 className="fw-bold mb-4">Рекомендуемые диагностические и механические услуги</h2>

          <div className="row g-4">
            {homeServices.map(service => (
              <div key={service.id} className="col-md-6 col-lg-3">
                <article className="card service-card h-100" style={{backgroundColor: 'white'}}>
                  <div className="card-body d-flex flex-column">
                    <div className="icon-circle mb-3">{service.icon}</div>
                    <h3 className="card-title h5 fw-bold">{service.title}</h3>
                    <p className="card-text flex-grow-1">{service.description}</p>
                  </div>
                  <div className="card-footer bg-white border-top d-flex justify-content-between align-items-center">
                    <p className="price mb-0"><strong>{service.price}</strong></p>
                    <Link to="/booking" className="text-decoration-none text-brand fw-semibold">
                      Забронировать сейчас →
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="how-it-works py-5 bg-light">
        <div className="container">
          <p className="subtitle text-uppercase fw-bold text-brand text-center mb-3" style={{fontSize: '0.8rem', letterSpacing: '0.15em'}}>
            ПРОСТОЕ БРОНИРОВАНИЕ
          </p>
          <h2 className="text-center fw-bold mb-5">Как это работает</h2>

          <div className="row g-4">
            {steps.map(step => (
              <div key={step.number} className="col-md-4">
                <div className="step">
                  <p className="step-number display-4 fw-bold text-muted mb-3">{step.number}</p>
                  <h3 className="h5 fw-bold mb-3">{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;