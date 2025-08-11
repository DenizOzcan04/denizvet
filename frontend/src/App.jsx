import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { FaPaw, FaShoppingCart } from 'react-icons/fa'; // 🛒 sepet ikonu
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import HomePage from './pages/HomePage';
import AppointmentPage from './pages/AppointmentPage';
import ProductPage from './pages/ProductPage';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';
import AdminPage from './pages/AdminPage';
import SuccessPage from './pages/SuccessPage';
import CancelPage from './pages/CancelPage';
import BlogPage from './pages/BlogPage';
import BlogDetailPage from './pages/BlogDetailPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfUsePage from './pages/TermsOfUsePage';
import KvkkPage from './pages/KvkkPage';
import VetDashboardPage from './pages/VetDashboardPage';
import Footer from './components/Footer';
import CartPage from './pages/CartPage';
import { CartProvider, useCart } from './context/CartContext';

function AppWrapper() {
  return (
    <CartProvider>
      <Router>
        <App />
      </Router>
    </CartProvider>
  );
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const { cartItems } = useCart(); // 🛒 sepet
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedRole = localStorage.getItem('role');
    if (token && storedRole) {
      setIsLoggedIn(true);
      setRole(storedRole);
    }
  }, []);

  const handleNavigate = (path) => {
    if (path === '/admin' && role !== 'admin') return;
    navigate(path);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setIsLoggedIn(false);
    setRole('');
    navigate('/');
  };

  return (
    <div style={appContainerStyle}>
  <header style={headerStyle}>
    <div
      style={{ ...logoStyle, cursor: 'pointer' }}
      onClick={() => navigate('/')}
    >
      <FaPaw style={{ marginRight: '8px' }} />
      DenizVet
    </div>
        <nav style={navStyle}>
          <button onClick={() => handleNavigate('/')} style={navButtonStyle}>Anasayfa</button>
          <button onClick={() => handleNavigate('/appointment')} style={navButtonStyle}>Randevu</button>
          <button onClick={() => handleNavigate('/products')} style={navButtonStyle}>Ürünler</button>
          <button onClick={() => handleNavigate('/blog')} style={navButtonStyle}>Blog</button>

          {/* 🛒 Sepet Butonu */}
          <button onClick={() => handleNavigate('/cart')} style={navButtonStyle}>
            <FaShoppingCart style={{ marginRight: '6px' }} />
            Sepet ({cartCount})
          </button>

          {isLoggedIn ? (
            <>
              {role === 'user' && (
                <button onClick={() => handleNavigate('/profile')} style={navButtonStyle}>
                  Profil
                </button>
              )}
              {role === 'admin' && (
                <button onClick={() => handleNavigate('/admin')} style={navButtonStyle}>
                  Admin Panel
                </button>
              )}
              {role === 'vet' && (
                <button onClick={() => handleNavigate('/vet-dashboard')} style={navButtonStyle}>
                  Veteriner Paneli
                </button>
              )}
              <button onClick={handleLogout} style={navButtonStyle}>Çıkış Yap</button>
            </>
          ) : (
            <button onClick={() => handleNavigate('/login')} style={navButtonStyle}>Giriş Yap</button>
          )}
        </nav>
      </header>

      <main style={mainStyle}>
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/appointment" element={<AppointmentPage />} />
            <Route path="/products" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/login" element={<LoginPage setIsLoggedIn={setIsLoggedIn} setRole={setRole} />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/success" element={<SuccessPage />} />
            <Route path="/cancel" element={<CancelPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:id" element={<BlogDetailPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-of-use" element={<TermsOfUsePage />} />
            <Route path="/kvkk" element={<KvkkPage />} />
            <Route path="/vet-dashboard" element={<VetDashboardPage />} />
          </Routes>
        </div>
        <Footer />
      </main>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        theme="colored"
      />
    </div>
  );
}

const appContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  minHeight: '100vh',
};

const mainStyle = {
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  justifyContent: 'space-between',
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  backgroundColor: '#f4976c',
  padding: '10px 20px',
  color: 'white',
};

const logoStyle = {
  display: 'flex',
  alignItems: 'center',
  fontSize: '24px',
  fontWeight: 'bold',
};

const navStyle = {
  display: 'flex',
  gap: '20px',
};

const navButtonStyle = {
  color: 'white',
  backgroundColor: 'transparent',
  border: 'none',
  fontSize: '18px',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  transition: 'all 0.3s ease',
};

export default AppWrapper;
