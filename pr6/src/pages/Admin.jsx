import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getBookings, getMechanics, updateBookingStatus } from '../api';
import { useLocation } from 'react-router-dom';

function Admin() {
  const [mechanicFilter, setMechanicFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const location = useLocation();
  const [bookings, setBookings] = useState([]);
  const [mechanics, setMechanics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [bookingsData, mechanicsData] = await Promise.all([
          getBookings(),
          getMechanics()
        ]);
        setBookings(bookingsData);
        setMechanics(mechanicsData);
        setError(null);
      } catch (err) {
        setError('Не удалось загрузить данные. Убедитесь, что API запущен.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const filteredBookings = useMemo(() => {
    return bookings.filter(booking => {
      const matchesMechanic = mechanicFilter === 'all' || booking.mechanicId === parseInt(mechanicFilter);
      const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
      return matchesMechanic && matchesStatus;
    });
  }, [bookings, mechanicFilter, statusFilter]);

  const handleConfirm = async (id) => {
    try {
      await updateBookingStatus(id, 'confirmed');
      setBookings(prevBookings => 
        prevBookings.map(booking => 
          booking.id === id ? { ...booking, status: 'confirmed' } : booking
        )
      );
    } catch (err) {
      alert('Не удалось подтвердить бронирование: ' + err.message);
    }
  };

  const renderStatusBadge = (status) => {
    if (status === 'confirmed') {
      return <span className="badge bg-success">ПОДТВЕРЖДЕНО</span>;
    }
    if (status === 'pending') {
      return <span className="badge" style={{backgroundColor: '#FEF3C7', color: '#B45309'}}>В РАССМОТРЕНИИ</span>;
    }
    if (status === 'cancelled') {
      return <span className="badge bg-secondary">ОТМЕНЕНО</span>;
    }
    return <span className="badge bg-secondary">{status}</span>;
  };

  const getMechanicName = (mechanicId) => {
    if (!mechanicId) return 'Не назначен';
    const mechanic = mechanics.find(m => m.id === mechanicId);
    return mechanic ? mechanic.name : `Механик #${mechanicId}`;
  };

  if (loading) {
    return (
      <div className="container-fluid">
        <div className="row">
          <main className="col-md-10 p-4 text-center" style={{background: '#F8FAFC', minHeight: 'calc(100vh - 56px)'}}>
            <div className="spinner-border text-primary mt-5" role="status">
              <span className="visually-hidden">Загрузка...</span>
            </div>
            <p className="mt-3 text-muted">Загрузка данных...</p>
          </main>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-fluid">
        <div className="row">
          <main className="col-md-10 p-4" style={{background: '#F8FAFC', minHeight: 'calc(100vh - 56px)'}}>
            <div className="alert alert-danger">{error}</div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="row">
        <aside className="col-md-2 admin-sidebar p-3 d-none d-md-block" style={{background: '#121214', minHeight: 'calc(100vh - 56px)'}}>
          <h2 className="text-uppercase small fw-bold text-white-50 mb-3 px-2" style={{fontSize: '0.75rem', letterSpacing: '0.1em'}}>Меню</h2>
          <ul className="nav flex-column">
            <li className="nav-item">
              <Link className="nav-link active text-white rounded px-3 py-2 mb-1" to="/admin" style={{background: '#F97316'}}>Панель управления</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white-50 rounded px-3 py-2 mb-1" to="/orders">Мои заказы</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white-50 rounded px-3 py-2 mb-1" to="/services">Услуги</Link>
            </li>
          </ul>
        </aside>

        <main className="col-md-10 p-4" style={{background: '#F8FAFC', minHeight: 'calc(100vh - 56px)'}}>
          <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-4">
            <div className="admin-header-left">
              <h1 className="h3 fw-bold mb-1">Панель управления бронью</h1>
              <p className="text-muted small mb-0">Управляйте текущими бронированиями, назначениями и журналами расписаний.</p>
            </div>
            <div className="d-flex align-items-center gap-2 flex-wrap">
              <div className="btn-group" role="group">
                <button type="button" className="btn btn-outline-secondary active">Просмотр списка</button>
                <button type="button" className="btn btn-outline-secondary">Просмотр календаря</button>
                <Link to="/admin/order/new" className="btn btn-primary">
                  <span className="me-1">+</span> Новое бронирование
                </Link>
              </div>
            </div>
          </div>

          <h2 className="h4 fw-bold mb-3">Статистика</h2>
          <div className="row g-3 mb-4">
            {[
              { title: 'ЗАКАЗЫ НА СЕГОДНЯ', value: '12', change: '+2 по сравнению со вчерашним днем' },
              { title: 'ЕЖЕДНЕВНЫЙ ДОХОД', value: '68500.00 ₽', change: '+15% по сравнению со средним показателем' },
              { title: 'АКТИВНЫЕ КЛИЕНТЫ', value: '245', change: '+18 новых регистраций' },
              { title: 'СРЕДНИЙ РЕЙТИНГ', value: '4.7 / 5.0', change: 'На основе 850 отзывов' }
            ].map((stat, index) => (
              <div key={index} className="col-md-6 col-xl-3">
                <article className="stat-card card h-100 border-0 shadow-sm" style={{backgroundColor: 'white'}}>
                  <div className="card-body">
                    <h3 className="text-uppercase small text-muted fw-bold mb-2" style={{fontSize: '0.75rem', letterSpacing: '0.05em'}}>{stat.title}</h3>
                    <p className="stat-value display-6 fw-bold mb-2">{stat.value}</p>
                    <p className="stat-change small mb-0" style={{color: '#F97316', fontWeight: 600}}>{stat.change}</p>
                  </div>
                </article>
              </div>
            ))}
          </div>

          <section className="bookings-section card border-0 shadow-sm" style={{backgroundColor: 'white'}}>
            <div className="card-header bg-white d-flex justify-content-between align-items-center flex-wrap gap-3 py-3">
              <h2 className="h5 fw-bold mb-0">Активная регистрация для бронирования</h2>
              <div className="bookings-filters d-flex gap-2 flex-wrap">
                <div>
                  <select 
                    className="form-select form-select-sm" 
                    value={mechanicFilter}
                    onChange={(e) => setMechanicFilter(e.target.value)}
                  >
                    <option value="all">Все механики</option>
                    {mechanics.map(m => (
                      <option key={m.id} value={m.id}>{m.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <select 
                    className="form-select form-select-sm" 
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="all">Все статусы</option>
                    <option value="confirmed">Подтверждено</option>
                    <option value="pending">В рассмотрении</option>
                    <option value="cancelled">Отменено</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="table-responsive">
              <table className="table table-hover mb-0" style={{backgroundColor: 'white'}}>
                <thead style={{backgroundColor: 'white'}}>
                  <tr>
                    <th className="small text-uppercase">КЛИЕНТ</th>
                    <th className="small text-uppercase">АВТОМОБИЛЬ</th>
                    <th className="small text-uppercase">УСЛУГА</th>
                    <th className="small text-uppercase">ДАТА И ВРЕМЯ</th>
                    <th className="small text-uppercase">МЕХАНИК</th>
                    <th className="small text-uppercase">СТАТУС</th>
                    <th className="small text-uppercase">ДЕЙСТВИЯ</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map(booking => (
                    <tr key={booking.id}>
                      <td>{booking.user?.login || '—'}</td>
                      <td>{booking.car?.brand} {booking.car?.model} ({booking.car?.year})</td>
                      <td>{booking.service?.title || '—'}</td>
                      <td>{booking.date}, {booking.time}</td>
                      <td>{booking.mechanic?.name || 'Не назначен'}</td>
                      <td>{renderStatusBadge(booking.status)}</td>
                      <td>
                        {booking.status === 'pending' && (
                          <button type="button" className="btn btn-sm btn-primary me-1" onClick={() => handleConfirm(booking.id)}>
                            Подтвердить
                          </button>
                        )}
                        <Link to={`/admin/order/${booking.id}`} className="btn btn-sm btn-outline-secondary">
                          Управлять
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default Admin;