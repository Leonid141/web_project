import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-dark text-white py-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-5">
            <div className="footer-logo d-flex align-items-center gap-2 mb-3 fw-bold fs-5">
              ⚙️ AUTOPRO SERVICE
            </div>
            <p className="text-white-50">
              Профессиональная диагностика, ремонт и регулярное техническое обслуживание. 
              Обеспечение потребностей вашего автомобиля с абсолютной прозрачностью и соблюдением 
              высоких современных стандартов.
            </p>
          </div>
          <div className="col-lg-3">
            <h2 className="h6 text-uppercase fw-bold mb-3">УСЛУГИ</h2>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/services" className="text-decoration-none text-white-50">Диагностика моторного масла</Link></li>
              <li className="mb-2"><Link to="/services" className="text-decoration-none text-white-50">Замена тормозных колодок</Link></li>
              <li className="mb-2"><Link to="/services" className="text-decoration-none text-white-50">Регулировка положения колёс и шин</Link></li>
              <li className="mb-2"><Link to="/services" className="text-decoration-none text-white-50">Системы электрики</Link></li>
            </ul>
          </div>
          <div className="col-lg-4">
            <h2 className="h6 text-uppercase fw-bold mb-3">ПОСЕТИТЕ НАШ МАГАЗИН</h2>
            <address className="fst-normal text-white-50">
              г. Москва, ул. Автозаводская, д. 23, стр. 1<br />
              Пн - Сб: 8:00 - 18:00
            </address>
          </div>
        </div>
        <div className="footer-bottom border-top border-secondary pt-3 mt-4 text-start">
          <p className="mb-0 text-white-50 small">
            © 2026 Сервис AutoPro. Все права защищены. Профессиональные современные автомеханики.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;