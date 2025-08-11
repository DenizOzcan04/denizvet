import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  CircularProgress,
  Divider,
  Button,
  Stack,
} from '@mui/material';
import { CalendarToday } from '@mui/icons-material';
import { toast } from 'react-toastify';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import trLocale from '@fullcalendar/core/locales/tr';

function VetDashboardPage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  const fetchAppointments = async () => {
    try {
      const res = await fetch('https://denizvet-backend.onrender.com/api/appointments/clinic', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (res.ok) {
        setAppointments(data);
      } else {
        toast.error(data.message || 'Veri alınamadı');
      }
    } catch (err) {
      toast.error('Klinik randevuları alınamadı');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [token]);

  const updateStatus = async (id, newStatus) => {
    try {
      const res = await fetch(`https://denizvet-backend.onrender.com/api/appointments/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await res.json();

      if (res.ok) {
        if (newStatus === 'completed') {
          toast.success('Randevu onaylandı');
        } else if (newStatus === 'cancelled') {
          toast.info('Randevu iptal edildi');
        }
        fetchAppointments();
      } else {
        toast.error(data.message || 'Durum güncellenemedi');
      }
    } catch (err) {
      toast.error('Sunucu hatası');
    }
  };

  const calendarEvents = appointments.map((app) => ({
    title: `${app.petName} (${app.serviceType})`,
    date: app.date,
  }));

  return (
    <Box sx={{ p: 4, backgroundColor: '#f8f4f0', minHeight: '100vh' }}>
      <Typography variant="h4" gutterBottom>Klinik Paneli</Typography>

      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            <CalendarToday sx={{ verticalAlign: 'middle', mr: 1 }} />
            Randevular
          </Typography>
          <Divider sx={{ mb: 2 }} />

          {loading ? (
            <CircularProgress />
          ) : appointments.length === 0 ? (
            <Typography>Şu anda kliniğe atanmış bir randevu bulunmuyor.</Typography>
          ) : (
            <Grid container spacing={2}>
              {appointments.map((app) => (
                <Grid item xs={12} md={6} key={app._id}>
                  <Card variant="outlined" sx={{ borderLeft: '6px solid #1976d2' }}>
                    <CardContent>
                      <Typography><strong>Tarih:</strong> {app.date} - {app.time}</Typography>
                      <Typography><strong>Hayvan:</strong> {app.petType} - {app.petName}</Typography>
                      <Typography><strong>Hizmet:</strong> {app.serviceType}</Typography>
                      <Typography><strong>Sahip:</strong> {app.user?.name} {app.user?.surname}</Typography>
                      <Typography><strong>Email:</strong> {app.user?.email}</Typography>

                      <Stack direction="row" spacing={1} mt={2}>
                        <Button
                          variant="contained"
                          color="success"
                          size="small"
                          onClick={() => updateStatus(app._id, 'completed')}
                        >
                          Onayla
                        </Button>
                        <Button
                          variant="outlined"
                          color="error"
                          size="small"
                          onClick={() => updateStatus(app._id, 'cancelled')}
                        >
                          İptal Et
                        </Button>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </CardContent>
      </Card>

      <Card sx={{ mt: 5 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Randevu Takvimi
          </Typography>
          <Divider sx={{ mb: 2 }} />
           <FullCalendar
            plugins={[dayGridPlugin]}
            initialView="dayGridMonth"
            events={calendarEvents}
            locale={trLocale}
            height="400px"          // ⬅ Daha kompakt görünüm
            contentHeight="auto"
            aspectRatio={1.8}       // ⬅ Genişliği sınırlı tutar
            headerToolbar={{
            start: 'prev,next today',
            center: 'title',
            end: ''
           }}
  dayMaxEventRows={3}     // Çok fazla olayı daraltır
/>
        </CardContent>
      </Card>
    </Box>
  );
}

export default VetDashboardPage;
