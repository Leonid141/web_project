import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../api';

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false
  });

  const [errors, setErrors] = useState({
    email: '',
    password: ''
  });

  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    setFormData(prevState => ({
      ...prevState,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name]) {
      setErrors(prevState => ({ ...prevState, [name]: '' }));
    }
    if (apiError) setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = { email: '', password: '' };
    let isValid = true;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email) {
      newErrors.email = 'Введите адрес электронной почты';
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Некорректный формат email (пример: user@mail.ru)';
      isValid = false;
    }

    if (!formData.password) {
      newErrors.password = 'Введите пароль';
      isValid = false;
    } else if (formData.password.length < 6) {
      newErrors.password = 'Пароль должен быть не менее 6 символов';
      isValid = false;
    }

    if (!isValid) {
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);
      setApiError('');
      
      const user = await login(formData.email, formData.password);
      
      localStorage.setItem('user', JSON.stringify(user));
      
      alert(`Успешный вход!\nEmail: ${formData.email}\nЛогин: ${user.login}`);
      navigate('/orders');
    } catch (err) {
      setApiError(err.message || 'Не удалось войти. Проверьте данные.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-5">
            <div className="auth-form bg-white rounded-3 shadow p-4 p-md-5">
              <h1 className="fw-bold text-center mb-2">Доступ к порталу AUTOPRO</h1>
              <p className="text-center text-muted small mb-4">
                Выберите "Зарегистрироваться" или "Войти", если вы уже являетесь клиентом.
              </p>

              <nav className="auth-tabs mb-4">
                <ul className="nav nav-pills bg-light rounded-3 p-1">
                  <li className="nav-item flex-fill">
                    <Link className="nav-link active text-center rounded-3" to="/login">Авторизоваться</Link>
                  </li>
                  <li className="nav-item flex-fill">
                    <Link className="nav-link text-center rounded-3" to="/register">Зарегистрироваться</Link>
                  </li>
                </ul>
              </nav>

              {apiError && (
                <div className="alert alert-danger py-2 mb-3">{apiError}</div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label htmlFor="loginEmail" className="form-label text-uppercase small fw-bold text-muted">
                    Адрес электронной почты
                  </label>
                  <input
                    type="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    id="loginEmail"
                    name="email"
                    placeholder="Введите эл. почту"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>

                <div className="mb-3">
                  <label htmlFor="loginPassword" className="form-label text-uppercase small fw-bold text-muted">
                    Пароль
                  </label>
                  <input
                    type="password"
                    className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                    id="loginPassword"
                    name="password"
                    placeholder="Введите пароль"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                </div>

                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="remember"
                      name="remember"
                      checked={formData.remember}
                      onChange={handleChange}
                    />
                    <label className="form-check-label small" htmlFor="remember">Запомнить меня</label>
                  </div>
                  <a href="#" className="small text-decoration-none" style={{color: '#F97316', fontWeight: 600}}>
                    Забыли пароль?
                  </a>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary w-100 py-2"
                  disabled={loading}
                >
                  {loading ? 'Вход...' : 'Авторизоваться'}
                </button>
              </form>

              <div className="mt-3 p-2 bg-light rounded small text-center">
                <strong>Тестовый аккаунт:</strong><br />
                Email: anton@example.com<br />
                Пароль: 123456
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Login;