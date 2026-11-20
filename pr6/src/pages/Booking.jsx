import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { createBooking, getAllServices, getBookings } from '../api';

function Booking() {
  const [searchParams] = useSearchParams();
  const initialServiceId = searchParams.get('serviceId') || '';

  const user = JSON.parse(localStorage.getItem('user'));
  const currentUserId = user ? user.id : 1;

  const [selectedDate, setSelectedDate] = useState('Ср 17');
  const [selectedTime, setSelectedTime] = useState('09:30');
  const [selectedServiceId, setSelectedServiceId] = useState(initialServiceId);
  const [bookedSlots, setBookedSlots] = useState([]);

  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: '',
    plate: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);

  const dates = ['Пн 15', 'Вт 16', 'Ср 17', 'Чт 18', 'Пт 19', 'Сб 20'];
  const times = ['08:00', '09:30', '11:00', '13:30', '15:00', '16:30'];

  useEffect(() => {
    const loadServices = async () => {
      try {
        const data = await getAllServices();
        setServices(data);
        if (initialServiceId) {
          const service = data.find(s => s.id === parseInt(initialServiceId));
          if (service) {
            setSelectedService(service);
            setSelectedServiceId(String(service.id));
          }
        }
      } catch (err) {
        console.error('Не удалось загрузить услуги:', err);
      }
    };
    loadServices();
  }, [initialServiceId]);

  useEffect(() => {
    const loadBookedSlots = async () => {
      try {
        const bookings = await getBookings();
        const activeBookings = bookings.filter(b => b.status !== 'cancelled');
        const slots = activeBookings.map(b => `${b.date} ${b.time}`);
        setBookedSlots(slots);
      } catch (err) {
        console.error('Не удалось загрузить бронирования:', err);
      }
    };
    loadBookedSlots();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
    if (apiError) setApiError('');
  };

  const handleServiceChange = (e) => {
    const serviceId = e.target.value;
    setSelectedServiceId(serviceId);
    const service = services.find(s => s.id === parseInt(serviceId));
    setSelectedService(service);
  };

  const isSlotBooked = (date, time) => {
    const dayNumber = date.split(' ')[1];
    const formattedDate = `${dayNumber}.06.2026`;
    const slotString = `${formattedDate} ${time}`;
    return bookedSlots.includes(slotString);
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (isSlotBooked(selectedDate, selectedTime)) {
    setApiError('Выбранное время уже занято. Пожалуйста, выберите другое.');
    return;
  }

  if (!formData.brand || !formData.model || !formData.year || !formData.plate) {
    alert('Пожалуйста, заполните все поля информации об автомобиле.');
    return;
  }

  if (!selectedServiceId) {
    setApiError('Пожалуйста, выберите услугу.');
    return;
  }

  try {
    setLoading(true);
    setApiError('');

    const carResponse = await fetch('http://localhost:5269/api/Cars', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: currentUserId,
        brand: formData.brand,
        model: formData.model,
        year: parseInt(formData.year),
        plate: formData.plate,
        specs: ''
      })
    });
    if (!carResponse.ok) throw new Error('Не удалось создать автомобиль');
    const newCar = await carResponse.json();

    await createBooking({
      userId: currentUserId,
      carId: newCar.id,
      serviceId: parseInt(selectedServiceId),
      date: `${selectedDate.split(' ')[1]}.06.2026`,
      time: selectedTime,
      status: 'pending',
      mechanicId: null
    });

    setIsSubmitted(true);
  } catch (err) {
    setApiError(err.message || 'Не удалось создать бронирование');
  } finally {
    setLoading(false);
  }
};

  if (isSubmitted) {
    return (
      <main className="booking-page py-5">
        <div className="container text-center">
          <div className="card border-0 shadow-sm p-5" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div className="mb-4" style={{ fontSize: '4rem' }}>✅</div>
            <h2 className="fw-bold mb-3">Бронирование подтверждено!</h2>
            <p className="text-muted mb-4">
              Мы ждем вас <strong>{selectedDate}</strong> в <strong>{selectedTime}</strong>.<br />
              Автомобиль: {formData.brand} {formData.model} ({formData.plate})
            </p>
            <Link to="/services" className="btn btn-primary">Вернуться к каталогу услуг</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="booking-page py-5">
      <div className="container">
        <nav className="stepper bg-white border rounded-3 p-4 mb-4">
          <ol className="d-flex justify-content-center align-items-center flex-wrap list-unstyled mb-0 p-0">
            <li className="d-flex align-items-center gap-2 text-muted small">
              <span className="step-icon d-inline-flex align-items-center justify-content-center rounded-circle fw-semibold"
                style={{ width: '28px', height: '28px', background: '#D1FAE5', color: '#065F46' }}>✓</span>
              <span className="step-label">Выберите услугу</span>
              <span className="step-arrow mx-3 opacity-50">→</span>
            </li>
            <li className="d-flex align-items-center gap-2 small">
              <span className="step-icon d-inline-flex align-items-center justify-content-center rounded-circle fw-semibold text-white"
                style={{ width: '28px', height: '28px', background: 'var(--bs-primary, #F97316)' }}>2</span>
              <span className="step-label fw-bold text-dark">Выберите время</span>
              <span className="step-arrow mx-3 opacity-50">→</span>
            </li>
            <li className="d-flex align-items-center gap-2 text-muted small">
              <span className="step-icon d-inline-flex align-items-center justify-content-center rounded-circle fw-semibold"
                style={{ width: '28px', height: '28px', background: '#F8FAFC', color: '#64748B', border: '1px solid #E2E8F0' }}>3</span>
              <span className="step-label">Информация об авто</span>
              <span className="step-arrow mx-3 opacity-50">→</span>
            </li>
            <li className="d-flex align-items-center gap-2 text-muted small">
              <span className="step-icon d-inline-flex align-items-center justify-content-center rounded-circle fw-semibold"
                style={{ width: '28px', height: '28px', background: '#F8FAFC', color: '#64748B', border: '1px solid #E2E8F0' }}>4</span>
              <span className="step-label">Подтверждение</span>
            </li>
          </ol>
        </nav>

        <h1 className="text-center fw-bold mb-5">Бронирование услуги</h1>

        <div className="row g-4">
          <div className="col-lg-8">
            <section className="card mb-4" style={{ backgroundColor: 'white' }}>
              <div className="card-body">
                <h2 className="h4 fw-bold mb-4">Шаг 1: Выберите услугу</h2>

                <select
                  className="form-select mb-3"
                  value={selectedServiceId}
                  onChange={handleServiceChange}
                >
                  <option value="">— Выберите услугу —</option>
                  {services.map(service => (
                    <option key={service.id} value={service.id}>
                      {service.title}
                    </option>
                  ))}
                </select>

                <h2 className="h4 fw-bold mb-4">Шаг 2: Выберите дату и время</h2>

                <div className="row g-2 mb-4">
                  {dates.map(date => (
                    <div key={date} className="col-4 col-md-2">
                      <button
                        type="button"
                        className={`btn w-100 ${selectedDate === date ? 'btn-primary' : 'btn-outline-secondary'}`}
                        onClick={() => setSelectedDate(date)}
                      >
                        {date}
                      </button>
                    </div>
                  ))}
                </div>

                <p className="text-muted mb-3">Свободные места на {selectedDate} июня</p>

                <div className="row g-2">
                  {times.map(time => {
                    const isBooked = isSlotBooked(selectedDate, time);
                    return (
                      <div key={time} className="col-6 col-md-4">
                        <button
                          type="button"
                          className={`btn w-100 ${
                            isBooked 
                              ? 'btn-danger disabled' 
                              : selectedTime === time 
                                ? 'btn-dark' 
                                : 'btn-outline-secondary'
                          }`}
                          onClick={() => !isBooked && setSelectedTime(time)}
                          disabled={isBooked}
                        >
                          {time} {isBooked && '✗'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            <section className="card" style={{ backgroundColor: 'white' }}>
              <div className="card-body">
                <h2 className="h4 fw-bold mb-4">Шаг 3: Информация о транспортном средстве</h2>

                {apiError && (
                  <div className="alert alert-danger py-2">{apiError}</div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="bookBrand" className="form-label text-uppercase small fw-bold text-muted">Марка автомобиля</label>
                      <input
                        type="text"
                        className="form-control"
                        id="bookBrand"
                        name="brand"
                        value={formData.brand}
                        onChange={handleInputChange}
                        placeholder="Например: Toyota"
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="bookModel" className="form-label text-uppercase small fw-bold text-muted">Модель автомобиля</label>
                      <input
                        type="text"
                        className="form-control"
                        id="bookModel"
                        name="model"
                        value={formData.model}
                        onChange={handleInputChange}
                        placeholder="Например: Camry"
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="bookYear" className="form-label text-uppercase small fw-bold text-muted">Год</label>
                      <input
                        type="number"
                        className="form-control"
                        id="bookYear"
                        name="year"
                        value={formData.year}
                        onChange={handleInputChange}
                        placeholder="2019"
                        min="1900"
                        max="2026"
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="bookPlate" className="form-label text-uppercase small fw-bold text-muted">Номерной знак</label>
                      <input
                        type="text"
                        className="form-control"
                        id="bookPlate"
                        name="plate"
                        value={formData.plate}
                        onChange={handleInputChange}
                        placeholder="А 123 МВ 77"
                        required
                      />
                    </div>
                    <div className="col-12 mt-4">
                      <button
                        type="submit"
                        className="btn btn-primary w-100 py-2"
                        disabled={loading}
                      >
                        {loading ? 'Создание бронирования...' : 'Подтвердить бронирование'}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </section>
          </div>

          <div className="col-lg-4">
            <aside className="card sticky-top" style={{ backgroundColor: 'white', top: '100px' }}>
              <div className="card-body">
                <h2 className="h5 fw-bold mb-4">Краткое описание бронирования</h2>

                <div className="d-flex align-items-center gap-3 pb-3 mb-3 border-bottom">
                  <div className="icon-circle d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                    style={{ width: '48px', height: '48px', background: '#FFF7ED', color: '#F97316' }}>🔧</div>
                  <div>
                    <p className="fw-bold mb-1">
                      {selectedService ? selectedService.title : 'Услуга не выбрана'}
                    </p>
                    <p className="text-muted small mb-0">
                      {selectedService ? selectedService.category : '—'}
                    </p>
                  </div>
                </div>

                <table className="table table-borderless mb-3">
                  <tbody>
                    <tr>
                      <th className="text-muted small fw-normal ps-0">Дата</th>
                      <td className="text-end pe-0">{selectedDate.split(' ')[1]}.06.2026</td>
                    </tr>
                    <tr>
                      <th className="text-muted small fw-normal ps-0">Выбранное время</th>
                      <td className="text-end pe-0">{selectedTime}</td>
                    </tr>
                    <tr>
                      <th className="text-muted small fw-normal ps-0">Стоимость услуги</th>
                      <td className="text-end pe-0">{selectedService ? selectedService.price : '—'}</td>
                    </tr>
                    <tr>
                      <th className="text-muted small fw-normal ps-0">Плата за диагностику</th>
                      <td className="text-end pe-0">1500.00 ₽</td>
                    </tr>
                    <tr className="border-top">
                      <th className="fw-bold ps-0 pt-3">Общий диапазон суммы</th>
                      <td className="text-end pe-0 fw-bold pt-3 fs-5" style={{ color: '#F97316' }}>
                        {selectedService ? selectedService.price : '—'}
                      </td>
                    </tr>
                  </tbody>
                </table>

                <p className="text-muted small text-center mb-3">Нажмите "Подтвердить бронирование" в форме слева</p>
                <Link to="/services" className="btn btn-outline-secondary w-100">Вернуться к каталогу</Link>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Booking;