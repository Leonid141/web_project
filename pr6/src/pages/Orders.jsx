import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getBookings, updateBookingStatus } from '../api';

function Orders() {
  const user = JSON.parse(localStorage.getItem('user'));
  const userId = user ? user.id : 1;

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const bookingsData = await getBookings(userId);
        setBookings(bookingsData);
        setError(null);
      } catch (err) {
        setError('Не удалось загрузить данные. Убедитесь, что API запущен.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [userId]);

  const handleCancelOrder = async (bookingId) => {
    const confirmCancel = window.confirm('Вы уверены, что хотите отменить эту запись? Это действие нельзя будет отменить.');
    if (confirmCancel) {
      try {
        await updateBookingStatus(bookingId, 'cancelled');
        setBookings(prev => prev.map(b => 
          b.id === bookingId ? { ...b, status: 'cancelled' } : b
        ));
      } catch (err) {
        alert('Не удалось отменить бронирование: ' + err.message);
      }
    }
  };

  const upcomingBookings = bookings.filter(b => b.status === 'pending' || b.status === 'confirmed');
  const historyBookings = bookings.filter(b => b.status === 'cancelled');

  if (!user) {
    return (
      <main className="orders-page py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-3">Вы не авторизованы</h2>
          <p className="text-muted mb-4">Пожалуйста, войдите в систему для просмотра заказов.</p>
          <Link to="/login" className="btn btn-primary">Войти</Link>
        </div>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="orders-page py-5">
        <div className="container text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Загрузка...</span>
          </div>
          <p className="mt-3">Загрузка данных...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="orders-page py-5">
        <div className="container">
          <div className="alert alert-danger">{error}</div>
        </div>
      </main>
    );
  }

  return (
    <main className="orders-page py-5">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
          <div>
            <h1 className="fw-bold mb-1">С возвращением, {user.login}!</h1>
            <p className="text-muted mb-0">Отслеживайте процессы обслуживания автомобилей и текущие встречи с сервисными службами.</p>
          </div>
          <div className="d-flex gap-2 flex-wrap">
            <Link to="/booking" className="btn btn-primary">
              <span className="me-1">+</span> Забронировать новую услугу
            </Link>
          </div>
        </div>

        <div className="row">
          <div className="col-12">
            <section className="upcoming-bookings mb-4">
              <h2 className="h4 fw-bold mb-3">Предстоящие встречи</h2>
              
              {upcomingBookings.length === 0 ? (
                <div className="card" style={{backgroundColor: 'white'}}>
                  <div className="card-body text-center py-4">
                    <p className="text-muted mb-0">Нет предстоящих встреч</p>
                  </div>
                </div>
              ) : (
                upcomingBookings.map(booking => (
                  <article key={booking.id} className="card order-card mb-3" style={{backgroundColor: 'white'}}>
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <span className={`badge ${booking.status === 'confirmed' ? 'bg-success' : 'bg-warning text-dark'}`}>
                          {booking.status === 'confirmed' ? 'ПОДТВЕРЖДЕНО' : 'В РАССМОТРЕНИИ'}
                        </span>
                        <small className="text-muted">ID: {booking.id}</small>
                      </div>
                      <h3 className="h5 fw-bold mb-2">{booking.service?.title || `Услуга #${booking.serviceId}`}</h3>
                      <p className="text-muted mb-1">
                        {booking.car ? `${booking.car.brand} ${booking.car.model} (${booking.car.year})` : 'Автомобиль не указан'}
                      </p>
                      <p className="text-muted mb-1">{booking.date}, {booking.time}</p>
                      <p className="text-muted mb-3">
                        {booking.mechanic?.name || 'Механик не назначен'}
                      </p>
                      
                      <div className="d-flex gap-2 justify-content-end border-top pt-3">
                        <Link 
                          to="/booking" 
                          className={`btn btn-outline-secondary btn-sm ${booking.status === 'cancelled' ? 'disabled' : ''}`}
                          tabIndex={booking.status === 'cancelled' ? -1 : 0}
                        >
                          Изменить встречу
                        </Link>
                        <button 
                          type="button" 
                          className={`btn btn-sm ${booking.status === 'cancelled' ? 'btn-secondary disabled' : 'btn-outline-danger'}`}
                          onClick={() => handleCancelOrder(booking.id)}
                          disabled={booking.status === 'cancelled'}
                        >
                          {booking.status === 'cancelled' ? 'Встреча отменена' : 'Отменить встречу'}
                        </button>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </section>

            <section className="history-table">
              <h2 className="h4 fw-bold mb-3">История бронирования</h2>
              <div className="card" style={{backgroundColor: 'white'}}>
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="table-light">
                      <tr>
                        <th className="small text-uppercase">ДАТА</th>
                        <th className="small text-uppercase">ВРЕМЯ</th>
                        <th className="small text-uppercase">СТАТУС</th>
                        <th className="small text-uppercase">МЕХАНИК</th>
                      </tr>
                    </thead>
                    <tbody>
                      {historyBookings.length === 0 ? (
                        <tr>
                          <td colSpan="4" className="text-center text-muted py-3">История пуста</td>
                        </tr>
                      ) : (
                        historyBookings.map(booking => (
                          <tr key={booking.id}>
                            <td>{booking.date}</td>
                            <td>{booking.time}</td>
                            <td><span className="badge bg-secondary">ОТМЕНЕНО</span></td>
                            <td>{booking.mechanic?.name || '—'}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Orders;