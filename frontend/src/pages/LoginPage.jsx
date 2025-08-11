import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import jwtDecode from 'jwt-decode';
import { toast } from 'react-toastify';
import petsImage from '../assets/images/pets.jpg';

function LoginPage({ setIsLoggedIn, setRole }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSignup, setIsSignup] = useState(false);

  // Google Font'u dinamik olarak ekle
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('https://denizvet-backend.onrender.com/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success('Giriş başarılı!');
        localStorage.setItem('token', data.token);

        const decoded = jwtDecode(data.token);
        localStorage.setItem('role', decoded.role);
        if (decoded._id) {
          localStorage.setItem('userId', decoded._id);
        } else if (decoded.id) {
          localStorage.setItem('userId', decoded.id);
        }
        if (decoded.role === 'vet' && decoded.clinicName) {
          localStorage.setItem('clinicName', decoded.clinicName);
        }

        setRole(decoded.role);
        setIsLoggedIn(true);
        navigate('/');
      } else {
        toast.error(data.message || 'Giriş başarısız');
      }
    } catch (error) {
      toast.error('Giriş sırasında hata oluştu');
      console.error(error);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error('Şifreler eşleşmiyor!');
      return;
    }

    try {
      const response = await fetch('https://denizvet-backend.onrender.com/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, surname, email, password }),
      });

      const data = await response.json();
      toast.success(data.message || 'Kayıt başarılı!');
    } catch (error) {
      toast.error('Kayıt sırasında hata oluştu');
      console.error(error);
    }
  };

  return (
    <div style={pageStyle}>
      {/* Arka plan görseli */}
      <div style={overlayStyle}></div>

      {/* Giriş kutusu */}
      <div style={formContainerStyle}>
        <h1>{isSignup ? 'Hesap Oluştur' : 'Giriş Yap'}</h1>
        <form onSubmit={isSignup ? handleSignup : handleLogin} style={formStyle}>
          {isSignup && (
            <>
              <label>Ad:</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
              <label>Soyad:</label>
              <input type="text" value={surname} onChange={(e) => setSurname(e.target.value)} required />
            </>
          )}
          <label>E-posta:</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <label>Şifre:</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {isSignup && (
            <>
              <label>Şifre (Tekrar):</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </>
          )}
          <button type="submit" style={loginButtonStyle}>
            {isSignup ? 'Kayıt Ol' : 'Giriş Yap'}
          </button>
        </form>
        <button onClick={() => setIsSignup(!isSignup)} style={toggleButtonStyle}>
          {isSignup ? 'Zaten hesabınız var mı? Giriş Yap' : 'Hesabınız yok mu? Kayıt Ol'}
        </button>
      </div>
    </div>
  );
}

const pageStyle = {
  position: 'relative',
  backgroundImage: `url(${petsImage})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  minHeight: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'flex-start',
  paddingTop: '60px',
  fontFamily: "'Poppins', sans-serif",
};

const overlayStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.25)',
  zIndex: 1,
};

const formContainerStyle = {
  position: 'relative',
  zIndex: 2,
  backgroundColor: 'rgba(255, 255, 255, 0.75)',
  backdropFilter: 'blur(8px)',
  padding: '30px 25px',
  borderRadius: '12px',
  boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
  width: '100%',
  maxWidth: '400px',
  textAlign: 'center',
};

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
};

const loginButtonStyle = {
  marginTop: '10px',
  backgroundColor: '#28a745',
  color: 'white',
  border: 'none',
  padding: '12px',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '16px',
  transition: 'background-color 0.3s ease',
};
loginButtonStyle[':hover'] = { backgroundColor: '#218838' };

const toggleButtonStyle = {
  marginTop: '20px',
  backgroundColor: '#007bff',
  color: 'white',
  border: 'none',
  padding: '10px 20px',
  borderRadius: '5px',
  cursor: 'pointer',
  fontSize: '16px',
  transition: 'background-color 0.3s ease',
};
toggleButtonStyle[':hover'] = { backgroundColor: '#0056b3' };

export default LoginPage;
