import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Booking from './pages/Booking';
import Orders from './pages/Orders';
import Admin from './pages/Admin';
import AdminOrder from './pages/AdminOrder';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/admin" element={<Admin key={location.key} />} />
          <Route path="/admin/order/:id" element={<AdminOrder />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<h1 className="text-center py-5">404 - Страница не найдена</h1>} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;