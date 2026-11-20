import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getServices } from '../api';

function Services() {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [services, setServices] = useState([]);
  const [searchText, setSearchText] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadServices = async () => {
      try {
        setLoading(true);
        const data = await getServices('', '');
        setServices(data);
        setError(null);
      } catch (err) {
        setError('Не удалось загрузить услуги. Убедитесь, что API запущен.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadServices();
  }, []);

  const categories = [...new Set(services.map(s => s.category))];

  const filteredAndSortedServices = useMemo(() => {
    let result = services.filter(service => {
      const matchesSearch = service.title.toLowerCase().includes(searchText.toLowerCase()) ||
                            service.description.toLowerCase().includes(searchText.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    return result.sort((a, b) => {
      if (sortBy === 'price-asc') {
        const priceA = parseInt(a.price.match(/\d+/)[0]);
        const priceB = parseInt(b.price.match(/\d+/)[0]);
        return priceA - priceB;
      }
      if (sortBy === 'price-desc') {
        const priceA = parseInt(a.price.match(/\d+/)[0]);
        const priceB = parseInt(b.price.match(/\d+/)[0]);
        return priceB - priceA;
      }
      if (sortBy === 'duration') {
        const parseDuration = (str) => {
          if (!str) return 0;
          const lower = str.toLowerCase();
          if (lower.includes('час')) {
            const hours = parseFloat(str);
            return hours * 60;
          }
          if (lower.includes('минут')) {
            return parseFloat(str);
          }
          return 0;
        };
        
        return parseDuration(a.duration) - parseDuration(b.duration);
      }
      return a.id - b.id;
    });
  }, [searchText, selectedCategory, sortBy, services]);

  if (loading) {
    return (
      <main className="services-page py-5">
        <div className="container text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Загрузка...</span>
          </div>
          <p className="mt-3">Загрузка услуг...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="services-page py-5">
        <div className="container">
          <div className="alert alert-danger">{error}</div>
        </div>
      </main>
    );
  }

  return (
    <main className="services-page py-5">
      <div className="container">
        <h1 className="fw-bold mb-4">Каталог услуг</h1>

        <section className="catalog-section">
          <h2 className="h3 fw-bold mb-4">Все услуги</h2>

          <div className="card mb-4" style={{backgroundColor: 'white'}}>
            <div className="card-body">
              <div className="row g-3 align-items-center">
                <div className="col-md-5">
                  <input 
                    type="search" 
                    className="form-control" 
                    placeholder="Поиск услуги для ремонта автомобиля..."
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                  />
                </div>
                
                <div className="col-md-4">
                  <select 
                    className="form-select"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                  >
                    <option value="all">Все категории</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="col-md-3">
                  <select 
                    className="form-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="popular">Популярность</option>
                    <option value="price-asc">Цена: по возрастанию</option>
                    <option value="price-desc">Цена: по убыванию</option>
                    <option value="duration">Длительность</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-4">
            {filteredAndSortedServices.length === 0 ? (
              <div className="col-12 text-center py-5">
                <p className="text-muted fs-5">Услуги по вашему запросу не найдены</p>
                <button 
                  className="btn btn-outline-secondary"
                  onClick={() => {
                    setSearchText('');
                    setSelectedCategory('all');
                    setSortBy('popular');
                  }}
                >
                  Сбросить фильтры
                </button>
              </div>
            ) : (
              filteredAndSortedServices.map(service => (
                <div key={service.id} className="col-md-6 col-lg-4">
                  <article className="card catalog-card h-100" style={{backgroundColor: 'white'}}>
                    <div className="card-body d-flex flex-column">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <span className="badge" style={{backgroundColor: '#F1F5F9', color: '#F97316'}}>
                          {service.category}
                        </span>
                        <small className="text-muted">{service.duration}</small>
                      </div>
                      <h3 className="card-title h5 fw-bold">{service.title}</h3>
                      <p className="card-text flex-grow-1">{service.description}</p>
                    </div>
                    <div className="card-footer bg-white border-top">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <p className="text-uppercase small text-muted mb-1" style={{fontSize: '0.7rem'}}>ОРИЕНТИРОВОЧНАЯ ЦЕНА</p>
                          <p className="fw-bold mb-0 fs-5"><strong>{service.price}</strong></p>
                        </div>
                        <Link to="/booking" className="btn btn-primary">Забронировать</Link>
                      </div>
                    </div>
                  </article>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

export default Services;