import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  const linkClass = ({ isActive }) => 
    isActive ? 'nav-link active' : 'nav-link';

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          ⚙️ AUTOPRO <span className="text-brand">SERVICE</span>
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-label="Открыть меню навигации">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><NavLink className={linkClass} to="/">Главная</NavLink></li>
            <li className="nav-item"><NavLink className={linkClass} to="/services">Услуги</NavLink></li>
            <li className="nav-item"><NavLink className={linkClass} to="/booking">Бронирование услуги</NavLink></li>
            <li className="nav-item"><NavLink className={linkClass} to="/orders">Заказы</NavLink></li>
            <li className="nav-item"><NavLink className={linkClass} to="/admin">Панель администратора</NavLink></li>
          </ul>
          <div className="d-flex align-items-center gap-3">
            <a href="tel:89624253101" className="text-white text-decoration-none">📞 8-962-425-31-01</a>
            <Link to="/login" className="text-white text-decoration-none">Войти</Link>
            <Link to="/services" className="btn btn-primary">Записаться на приём</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;