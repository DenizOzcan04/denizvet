import React, { useState, useEffect } from 'react';
import PetsIcon from '@mui/icons-material/Pets';
import { Modal, Box, TextField, Button, Grid, Typography } from '@mui/material';

function ProfilePage() {
  const [userInfo, setUserInfo] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [orders, setOrders] = useState([]);
  const [editOpen, setEditOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', surname: '', address: '' });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    const fetchProfile = async () => {
      try {
        const response = await fetch('https://denizvet-backend.onrender.com/api/auth/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        if (response.ok) {
          setUserInfo(data);
          setFormData({
            name: data.name || '',
            surname: data.surname || '',
            address: data.address || '',
          });
        }
      } catch (error) {
        console.error('Profil alınamadı', error);
      }
    };

    const fetchAppointments = async () => {
      try {
        const response = await fetch('https://denizvet-backend.onrender.com/api/appointments/my', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        if (response.ok) setAppointments(data);
      } catch (error) {
        console.error('Randevu verileri alınamadı', error);
      }
    };

    const fetchOrders = async () => {
      try {
        const response = await fetch('https://denizvet-backend.onrender.com/api/orders/my-orders', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        if (response.ok) setOrders(data);
      } catch (error) {
        console.error('Sipariş verileri alınamadı', error);
      }
    };

    fetchProfile();
    fetchAppointments();
    fetchOrders();
  }, []);

  const handleOpen = () => setEditOpen(true);
  const handleClose = () => setEditOpen(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async () => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('https://denizvet-backend.onrender.com/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const updated = await response.json();
        setUserInfo(updated);
        handleClose();
      }
    } catch (err) {
      console.error('Profil güncellenemedi', err);
    }
  };

  return (
    <div style={pageStyle}>
      <div style={iconBgStyle}>
        <PetsIcon style={{ fontSize: 240, color: '#f1eae4' }} />
      </div>

      <h1 style={sectionTitleStyle}>🧑‍⚕️ Profilim</h1>

      {userInfo && (
        <Grid container spacing={4} justifyContent="center">
          <Grid item xs={12} md={5}>
            <div style={profileCardStyle}>
              <p><strong>Ad:</strong> {userInfo.name}</p>
              <p><strong>Soyad:</strong> {userInfo.surname}</p>
              <p><strong>Email:</strong> {userInfo.email}</p>
            </div>
          </Grid>
          <Grid item xs={12} md={5}>
            <div style={profileCardStyle}>
              <p><strong>Adres:</strong></p>
              <p>{userInfo.address || 'Henüz adres girilmedi.'}</p>
            </div>
          </Grid>
        </Grid>
      )}

      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <Button variant="contained" color="primary" onClick={handleOpen} sx={{ textTransform: 'none'}}>Profili Düzenle</Button>
      </Box>

      <h2 style={sectionTitleStyle}>📅 Randevularım</h2>
      {appointments.length > 0 ? (
        <div style={appointmentsContainerStyle}>
          {appointments.map((appt) => (
            <div style={appointmentCardStyle} key={appt._id}>
              <h3>{appt.petType} - {appt.petName}</h3>
              <p><strong>Randevu Türü:</strong> {appt.serviceType}</p>
              <p><strong>Tarih ve Saat:</strong> {appt.date} - {appt.time}</p>
              <p><strong>Klinik:</strong> {appt.clinic}</p>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ marginTop: '10px' }}>Henüz randevunuz yok.</p>
      )}

      <h2 style={sectionTitleStyle}>🛒 Siparişlerim</h2>
      {orders.length > 0 ? (
        <div style={appointmentsContainerStyle}>
          {orders.map((order) => (
            <div style={appointmentCardStyle} key={order._id}>
              <h3>Sipariş #{order._id.slice(-6).toUpperCase()}</h3>
              <p><strong>Tarih:</strong> {new Date(order.createdAt).toLocaleString()}</p>
              <p><strong>Tutar:</strong> {order.totalAmount.toFixed(2)} TL</p>
              <p><strong>Durum:</strong> {order.paymentStatus}</p>
              <div style={{ marginTop: '10px' }}>
                <strong>Ürünler:</strong>
                <ul style={{ paddingLeft: '20px' }}>
                  {order.cartItems.map((item, i) => (
                    <li key={i}>
                      {item.name} × {item.quantity} — {item.price} TL
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={infoCardStyle}>
          <p>🚧 Henüz siparişiniz yok.</p>
        </div>
      )}

      <Modal open={editOpen} onClose={handleClose}>
        <Box sx={modalStyle}>
          <Typography variant="h6" gutterBottom>Profili Düzenle</Typography>
          <TextField label="Ad" name="name" fullWidth margin="normal" value={formData.name} onChange={handleChange} />
          <TextField label="Soyad" name="surname" fullWidth margin="normal" value={formData.surname} onChange={handleChange} />
          <TextField label="Adres" name="address" fullWidth margin="normal" value={formData.address} onChange={handleChange} />
          <Box sx={{ textAlign: 'right', mt: 2 }}>
            <Button onClick={handleClose} sx={{ mr: 1 }}>İptal</Button>
            <Button variant="contained" onClick={handleSave}>Kaydet</Button>
          </Box>
        </Box>
      </Modal>

      <div style={{ height: '60px' }}></div>
    </div>
  );
}

const pageStyle = {
  minHeight: '100dvh',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  padding: '40px',
  textAlign: 'center',
  background: 'linear-gradient(to right, #f8f4f0, #ffffff)',
  position: 'relative',
};

const iconBgStyle = {
  position: 'fixed',
  bottom: '40px',
  right: '40px',
  opacity: 0.1,
  zIndex: 0,
  pointerEvents: 'none',
};

const sectionTitleStyle = {
  fontSize: '28px',
  margin: '40px 0 20px 0',
  color: '#333',
  textShadow: '1px 1px 3px rgba(255, 255, 255, 0.6)',
};

const profileCardStyle = {
  padding: '20px',
  backgroundColor: '#ffffff',
  borderRadius: '8px',
  boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)',
  textAlign: 'left',
};

const appointmentsContainerStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
  gap: '20px',
  marginTop: '20px',
};

const appointmentCardStyle = {
  backgroundColor: '#ffffff',
  borderRadius: '10px',
  padding: '20px',
  boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)',
  textAlign: 'left',
  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
};

const infoCardStyle = {
  backgroundColor: '#fff',
  padding: '20px',
  borderRadius: '10px',
  boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
  maxWidth: '600px',
  margin: '0 auto',
  textAlign: 'center',
};

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  backgroundColor: '#fff',
  padding: '30px',
  borderRadius: '12px',
  boxShadow: 24,
  width: 400,
};

export default ProfilePage;
