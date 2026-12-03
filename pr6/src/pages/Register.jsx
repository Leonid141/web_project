import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../api';

function Register() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    email: '',
    login: '',
    password: '',
    confirmPassword: '',
    consent: false
  });

  const [errors, setErrors] = useState({
    email: '',
    login: '',
    password: '',
    confirmPassword: '',
    consent: ''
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
    
    const newErrors = { email: '', login: '', password: '', confirmPassword: '', consent: '' };
    let isValid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email) {
      newErrors.email = 'Введите адрес электронной почты';
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Некорректный формат email';
      isValid = false;
    }

    if (!formData.login) {
      newErrors.login = 'Введите логин';
      isValid = false;
    } else if (formData.login.length < 3) {
      newErrors.login = 'Логин должен быть не менее 3 символов';
      isValid = false;
    }

    if (!formData.password) {
      newErrors.password = 'Введите пароль';
      isValid = false;
    } else if (formData.password.length < 6) {
      newErrors.password = 'Пароль должен быть не менее 6 символов';
      isValid = false;
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Пароли не совпадают';
      isValid = false;
    }

    if (!formData.consent) {
      newErrors.consent = 'Необходимо дать согласие на обработку персональных данных';
      isValid = false;
    }

    if (!isValid) {
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);
      setApiError('');
      
      const user = await register(formData.email, formData.login, formData.password);
      
      localStorage.setItem('user', JSON.stringify(user));

      alert(`Регистрация успешна!\nЛогин: ${user.login}\nEmail: ${user.email}`);
      navigate('/orders');
    } catch (err) {
      setApiError(err.message || 'Не удалось зарегистрироваться. Попробуйте другой email.');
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
              <h1 className="fw-bold text-center mb-4">Доступ к порталу AUTOPRO</h1>

              <nav className="auth-tabs mb-4">
                <ul className="nav nav-pills bg-light rounded-3 p-1">
                  <li className="nav-item flex-fill">
                    <Link className="nav-link text-center rounded-3" to="/login">
                      Авторизоваться
                    </Link>
                  </li>
                  <li className="nav-item flex-fill">
                    <Link className="nav-link active text-center rounded-3" to="/register">
                      Зарегистрироваться
                    </Link>
                  </li>
                </ul>
              </nav>

              {apiError && (
                <div className="alert alert-danger py-2 mb-3">{apiError}</div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label htmlFor="regEmail" className="form-label text-uppercase small fw-bold text-muted">
                    Адрес электронной почты
                  </label>
                  <input
                    type="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    id="regEmail"
                    name="email"
                    placeholder="Введите эл. почту"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>

                <div className="mb-3">
                  <label htmlFor="regLogin" className="form-label text-uppercase small fw-bold text-muted">
                    Логин
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.login ? 'is-invalid' : ''}`}
                    id="regLogin"
                    name="login"
                    placeholder="Введите логин"
                    value={formData.login}
                    onChange={handleChange}
                  />
                  {errors.login && <div className="invalid-feedback">{errors.login}</div>}
                </div>

                <div className="mb-3">
                  <label htmlFor="regPassword" className="form-label text-uppercase small fw-bold text-muted">
                    Пароль
                  </label>
                  <input
                    type="password"
                    className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                    id="regPassword"
                    name="password"
                    placeholder="Введите пароль"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                </div>

                <div className="mb-3">
                  <label htmlFor="regConfirmPassword" className="form-label text-uppercase small fw-bold text-muted">
                    Повторите пароль
                  </label>
                  <input
                    type="password"
                    className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                    id="regConfirmPassword"
                    name="confirmPassword"
                    placeholder="Повторите пароль"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                  {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
                </div>

                <div className="mb-4">
                  <div className="form-check">
                    <input
                      className={`form-check-input ${errors.consent ? 'is-invalid' : ''}`}
                      type="checkbox"
                      id="consent"
                      name="consent"
                      checked={formData.consent}
                      onChange={handleChange}
                    />
                    <label className="form-check-label small text-muted" htmlFor="consent">
                      Я даю согласие на обработку персональных данных
                    </label>
                  </div>
                  {errors.consent && <div className="text-danger small mt-1">{errors.consent}</div>}
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary w-100 py-2"
                  disabled={loading}
                >
                  {loading ? 'Регистрация...' : 'Зарегистрироваться'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Register;