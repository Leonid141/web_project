import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getBookingById, updateBooking, deleteBooking, getMechanics, getAllServices, getUsers } from '../api';

function AdminOrder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = id === 'new';

  const [loading, setLoading] = useState(!isNew);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [mechanics, setMechanics] = useState([]);
  const [services, setServices] = useState([]);
  const [users, setUsers] = useState([]);

  const [booking, setBooking] = useState({
    id: 0,
    userId: '',
    carId: '',
    carBrand: '',
    carModel: '',
    carYear: '',
    carPlate: '',
    serviceId: '',
    date: '',
    time: '',
    status: '',
    mechanicId: '',
    user: null,
    car: null,
    service: null,
    mechanic: null
  });

  useEffect(() => {
    const loadRefs = async () => {
      try {
        const [m, s, u] = await Promise.all([getMechanics(), getAllServices(), getUsers()]);
        setMechanics(m);
        setServices(s);
        setUsers(u);
      } catch (err) {
        console.error(err);
      }
    };
    loadRefs();
  }, []);

  useEffect(() => {
    if (isNew) return;
    const loadBooking = async () => {
      try {
        setLoading(true);
        const data = await getBookingById(id);
        setBooking(data);
        setError('');
      } catch (err) {
        setError('Не удалось загрузить заказ');
      } finally {
        setLoading(false);
      }
    };
    loadBooking();
  }, [id, isNew]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBooking(prev => ({ ...prev, [name]: value }));
    setSuccess('');
  };

  const handleSave = async () => {
    try {
      setSuccess('');
      setError('');

      let finalCarId = parseInt(booking.carId) || 0;

      if (isNew && !finalCarId && booking.carModel) {
        const carResponse = await fetch('http://localhost:5269/api/Cars', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: parseInt(booking.userId) || 1,
            brand: booking.carModel.split(' ')[0] || 'Неизвестно', // Берем первое слово как марку
            model: booking.carModel || 'Неизвестно',
            year: parseInt(booking.carYear) || 2020,
            plate: booking.carPlate || '000',
            specs: ''
          })
        });
        
        if (!carResponse.ok) throw new Error('Не удалось создать автомобиль');
        const newCar = await carResponse.json();
        finalCarId = newCar.id;
      }

      const payload = {
        id: 0,
        userId: parseInt(booking.userId) || 1,
        carId: finalCarId,
        serviceId: parseInt(booking.serviceId) || 1,
        date: booking.date,
        time: booking.time,
        status: booking.status || 'pending',
        mechanicId: booking.mechanicId ? parseInt(booking.mechanicId) : null
      };

      let response;
      if (isNew) {
        response = await fetch('http://localhost:5269/api/Bookings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Не удалось создать заказ');
        }
        setSuccess('Заказ создан');
      } else {
        response = await updateBooking(booking.id, { ...payload, id: booking.id });
        if (!response.ok) throw new Error('Не удалось обновить заказ');
        setSuccess('Изменения сохранены');
      }

      setTimeout(() => navigate('/admin'), 1000);
    } catch (err) {
      setError(err.message);
      console.error('Ошибка при сохранении:', err);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Вы уверены, что хотите удалить этот заказ?')) return;
    try {
      await deleteBooking(booking.id);
      navigate('/admin');
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return (
      <div className="container-fluid">
        <div className="row">
          <AdminSidebar />
          <main className="col-md-10 p-4 text-center" style={{ background: '#F8FAFC', minHeight: 'calc(100vh - 56px)' }}>
            <div className="spinner-border text-primary mt-5" role="status"></div>
          </main>
        </div>
      </div>
    );
  }

  const statusBadge = () => {
    if (isNew || !booking.status) return null;
    if (booking.status === 'confirmed') return <span className="badge bg-success">Подтверждено</span>;
    if (booking.status === 'pending') return <span className="badge" style={{ background: '#FEF3C7', color: '#B45309' }}>В РАССМОТРЕНИИ</span>;
    if (booking.status === 'cancelled') return <span className="badge bg-secondary">ОТМЕНЕНО</span>;
    return null;
  };

  const subtitle = isNew
    ? 'Создание нового заказа'
    : `${booking.user?.login || 'Неизвестный'} · ${booking.car?.brand || ''} ${booking.car?.model || ''} (${booking.car?.year || ''})`;

  return (
    <div className="container-fluid">
      <div className="row">
        <AdminSidebar />

        <main className="col-md-10 p-4" style={{ background: '#F8FAFC', minHeight: 'calc(100vh - 56px)' }}>
          <Link to="/admin" className="text-decoration-none text-muted small d-inline-block mb-3">
            ← К списку заказов
          </Link>

          <div className="d-flex justify-content-between align-items-start mb-4">
            <div>
              <h1 className="h3 fw-bold mb-1">Управление заказом</h1>
              <p className="text-muted small mb-0">{subtitle}</p>
            </div>
            {statusBadge()}
          </div>

          {error && <div className="alert alert-danger py-2">{error}</div>}
          {success && <div className="alert alert-success py-2">{success}</div>}

          <div className="row g-4">
            <div className="col-lg-7">
              <section className="card mb-3 border-0 shadow-sm" style={{ background: 'white' }}>
                <div className="card-body">
                  <h2 className="h6 fw-bold mb-3">Данные клиента</h2>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="small text-muted d-block mb-1">Клиент</label>
                      {isNew ? (
                        <select className="form-select" name="userId" value={booking.userId} onChange={handleChange}>
                          <option value="">Выберите клиента</option>
                          {users.map(u => <option key={u.id} value={u.id}>{u.login}</option>)}
                        </select>
                      ) : (
                        <p className="fw-bold mb-0">{booking.user?.login || 'Не указан'}</p>
                      )}
                    </div>
                    <div className="col-md-6">
                      <label className="small text-muted d-block mb-1">Телефон</label>
                      {isNew ? (
                        <input type="text" className="form-control" placeholder="Не указан" />
                      ) : (
                        <p className="fw-bold mb-0">Не указан</p>
                      )}
                    </div>
                    <div className="col-md-6">
                      <label className="small text-muted d-block mb-1">Электронная почта</label>
                      {isNew ? (
                        <input type="text" className="form-control" placeholder="Не указана" />
                      ) : (
                        <p className="fw-bold mb-0">{booking.user?.email || 'Не указана'}</p>
                      )}
                    </div>
                  </div>
                </div>
              </section>

              <section className="card mb-3 border-0 shadow-sm" style={{ background: 'white' }}>
                <div className="card-body">
                  <h2 className="h6 fw-bold mb-3">Автомобиль</h2>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="small text-muted d-block mb-1">Марка и модель</label>
                      {isNew ? (
                        <input 
                          type="text" 
                          className="form-control" 
                          name="carModel" 
                          value={booking.carModel} 
                          onChange={handleChange}                           
                        />
                      ) : (
                        <p className="fw-bold mb-0">{booking.car?.brand} {booking.car?.model}</p>
                      )}
                    </div>
                    <div className="col-md-6">
                      <label className="small text-muted d-block mb-1">Год выпуска</label>
                      {isNew ? (
                        <input 
                          type="number" 
                          className="form-control" 
                          name="carYear" 
                          value={booking.carYear} 
                          onChange={handleChange} 
                        />
                      ) : (
                        <p className="fw-bold mb-0">{booking.car?.year}</p>
                      )}
                    </div>
                    <div className="col-md-6">
                      <label className="small text-muted d-block mb-1">Госномер</label>
                      {isNew ? (
                        <input 
                          type="text" 
                          className="form-control" 
                          name="carPlate" 
                          value={booking.carPlate} 
                          onChange={handleChange} 
                        />
                      ) : (
                        <p className="fw-bold mb-0">{booking.car?.plate || 'Не указан'}</p>
                      )}
                    </div>
                  </div>
                </div>
              </section>

              <section className="card border-0 shadow-sm" style={{ background: 'white' }}>
                <div className="card-body">
                  <h2 className="h6 fw-bold mb-3">Услуга и стоимость</h2>
                  <label className="small text-muted d-block mb-1">Выбранная услуга</label>
                  {isNew ? (
                    <select className="form-select" name="serviceId" value={booking.serviceId} onChange={handleChange}>
                      <option value="">Выберите услугу</option>
                      {services.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                    </select>
                  ) : (
                    <p className="fw-bold mb-3">{booking.service?.title || 'Не указана'}</p>
                  )}
                  <div className="d-flex justify-content-between align-items-center border-top pt-3 mt-3">
                    <span className="small text-muted">Стоимость</span>
                    <span className="fw-bold">{isNew ? 'Не указана' : (booking.service?.price || 'Не указана')}</span>
                  </div>
                </div>
              </section>
            </div>

            <div className="col-lg-5">
              <section className="card mb-3 border-0 shadow-sm" style={{ background: 'white' }}>
                <div className="card-body">
                  <h2 className="h6 fw-bold mb-3">Статус заказа</h2>
                  <label className="small text-muted d-block mb-1">Текущий статус</label>
                  <select className="form-select" name="status" value={booking.status} onChange={handleChange}>
                    <option value="">—</option>
                    <option value="pending">В рассмотрении</option>
                    <option value="confirmed">Подтверждено</option>
                    <option value="cancelled">Отменено</option>
                  </select>
                </div>
              </section>

              <section className="card mb-3 border-0 shadow-sm" style={{ background: 'white' }}>
                <div className="card-body">
                  <h2 className="h6 fw-bold mb-3">Механик</h2>
                  <select className="form-select" name="mechanicId" value={booking.mechanicId || ''} onChange={handleChange}>
                    <option value="">—</option>
                    {mechanics.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                  </select>
                  <p className="small text-muted mt-2 mb-0">Для смены выберите другого механика.</p>
                </div>
              </section>

              <section className="card border-0 shadow-sm" style={{ background: 'white' }}>
                <div className="card-body">
                  <h2 className="h6 fw-bold mb-3">Дата и время встречи</h2>
                  <div className="row g-3">
                    <div className="col-6">
                      <label className="small text-muted d-block mb-1">Дата</label>
                      <input type="text" className="form-control" name="date" value={booking.date} onChange={handleChange} />
                    </div>
                    <div className="col-6">
                      <label className="small text-muted d-block mb-1">Время</label>
                      <input type="text" className="form-control" name="time" value={booking.time} onChange={handleChange} />
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>

          <div className="border-top mt-4 pt-4 d-flex justify-content-between align-items-center flex-wrap gap-2">
            <p className="text-muted small mb-0">Изменения применяются после сохранения.</p>
            <div className="d-flex gap-2">
              <Link to="/admin" className="btn btn-outline-secondary">Назад</Link>
              <button type="button" className="btn btn-primary" style={{ background: '#F97316', borderColor: '#F97316' }} onClick={handleSave}>
                Сохранить изменения
              </button>
              {!isNew && (
                <button type="button" className="btn btn-danger" onClick={handleDelete}>
                  Удалить заказ
                </button>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function AdminSidebar() {
  return (
    <aside className="col-md-2 admin-sidebar p-3 d-none d-md-block" style={{ background: '#121214', minHeight: 'calc(100vh - 56px)' }}>
      <h2 className="text-uppercase small fw-bold text-white-50 mb-3 px-2" style={{ fontSize: '0.75rem', letterSpacing: '0.1em' }}>Меню</h2>
      <ul className="nav flex-column">
        <li className="nav-item">
          <Link className="nav-link active text-white rounded px-3 py-2 mb-1" to="/admin" style={{ background: '#F97316' }}>Панель управления</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white-50 rounded px-3 py-2 mb-1" to="/orders">Заказы</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white-50 rounded px-3 py-2 mb-1" to="/services">Услуги</Link>
        </li>
      </ul>
    </aside>
  );
}

export default AdminOrder;