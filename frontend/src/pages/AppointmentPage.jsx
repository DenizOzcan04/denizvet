import React, { useState } from 'react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function AppointmentPage() {
  const [petType, setPetType] = useState('');
  const [petName, setPetName] = useState('');
  const [serviceType, setServiceType] = useState('');
  const [clinic, setClinic] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const token = localStorage.getItem('token');
  const isLoggedIn = !!token;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isLoggedIn) {
      toast.info('Randevu alabilmek için giriş yapmalısınız.');
      return;
    }

    try {
      const response = await fetch('https://denizvet-backend.onrender.com/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          petType,
          petName,
          serviceType,
          clinic,
          date,
          time,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success('Randevu başarıyla alındı!');
        setPetType('');
        setPetName('');
        setServiceType('');
        setClinic('');
        setDate('');
        setTime('');
      } else if (response.status === 409) {
        toast.error('Bu tarih ve saatte seçilen klinikte zaten bir randevu var.');
      } else {
        toast.error(data.message || 'Bir hata oluştu.');
      }
    } catch (error) {
      toast.error('Sunucu hatası');
    }
  };

  return (
    <div style={outerContainerStyle}>
      <div style={leftPanelStyle}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/616/616408.png"
          alt="Vet illustration"
          style={{ width: '80%', maxWidth: '300px' }}
        />
        <h2 style={{ color: '#fff', marginTop: '20px' }}>Evcil Dostunuz İçin En İyisi!</h2>
      </div>
      <div style={rightPanelStyle}>
        <h1 style={{ color: '#333' }}>🗓️ Randevu Al</h1>
        <form onSubmit={handleSubmit} style={formStyle}>
          <label style={labelStyle}>
            Evcil Hayvan Türü:
            <select value={petType} onChange={(e) => setPetType(e.target.value)} style={inputStyle} required>
              <option value="">Seçiniz</option>
              <option value="Kedi">Kedi</option>
              <option value="Köpek">Köpek</option>
              <option value="Kuş">Kuş</option>
              <option value="Diğer">Diğer</option>
            </select>
          </label>

          <label style={labelStyle}>
            Evcil Hayvan İsmi:
            <input
              type="text"
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
              style={inputStyle}
              required
            />
          </label>

          <label style={labelStyle}>
            Randevu Türü:
            <select value={serviceType} onChange={(e) => setServiceType(e.target.value)} style={inputStyle} required>
              <option value="">Seçiniz</option>
              <option value="Genel Muayene">Genel Muayene</option>
              <option value="Aşı - Kuduz">Aşı - Kuduz</option>
              <option value="Aşı - Karma">Aşı - Karma</option>
              <option value="Parazit Kontrolü">Parazit Kontrolü</option>
              <option value="Diş Temizliği">Diş Temizliği</option>
              <option value="Tırnak Kesimi">Tırnak Kesimi</option>
            </select>
          </label>

          <label style={labelStyle}>
            Klinik Seçimi:
            <select value={clinic} onChange={(e) => setClinic(e.target.value)} style={inputStyle} required>
              <option value="">Seçiniz</option>
              <option value="Merkez Veteriner Kliniği">Merkez Veteriner Kliniği</option>
              <option value="Hayvan Dostu Polikliniği">Hayvan Dostu Polikliniği</option>
              <option value="Pati Kliniği">Pati Kliniği</option>
            </select>
          </label>

          <label style={labelStyle}>
            Tarih:
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={inputStyle}
              required
            />
          </label>

          <label style={labelStyle}>
            Saat:
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              style={inputStyle}
              required
            />
          </label>

          {!isLoggedIn && (
            <div style={{ color: '#6c757d', fontSize: '14px', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '16px' }}>ℹ️</span>
              <span>
                Randevu alabilmek için <a href="/login" style={{ color: '#007bff', textDecoration: 'none' }}>giriş yapmalısınız</a>.
              </span>
            </div>
          )}

          <button
            type="submit"
            style={{
              ...buttonStyle,
              backgroundColor: isLoggedIn ? '#007bff' : '#cccccc',
              cursor: isLoggedIn ? 'pointer' : 'not-allowed',
            }}
            disabled={!isLoggedIn}
          >
            Randevuyu Kaydet
          </button>
        </form>
      </div>
    </div>
  );
}

// Stil tanımlamaları
const outerContainerStyle = {
  display: 'flex',
  minHeight: '100vh',
  background: '#f8f4f0',
};

const leftPanelStyle = {
  flex: 1,
  backgroundColor: '#ff9966',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '40px',
  color: 'white',
};

const rightPanelStyle = {
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  padding: '40px',
};

const formStyle = {
  backgroundColor: '#ffffff',
  padding: '30px',
  borderRadius: '10px',
  boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.1)',
  width: '100%',
  maxWidth: '400px',
  margin: '0 auto',
};

const labelStyle = {
  marginBottom: '15px',
  fontSize: '15px',
  fontWeight: '500',
  display: 'block',
  color: '#555',
};

const inputStyle = {
  padding: '10px',
  fontSize: '14px',
  width: '100%',
  marginTop: '5px',
  marginBottom: '15px',
  borderRadius: '6px',
  border: '1px solid #ccc',
};

const buttonStyle = {
  padding: '12px 20px',
  color: 'white',
  border: 'none',
  borderRadius: '6px',
  fontSize: '16px',
  marginTop: '10px',
};

export default AppointmentPage;
