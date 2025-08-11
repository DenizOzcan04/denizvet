const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const auth = require('../middleware/authMiddleware');
const vetMiddleware = require('../middleware/vetMiddleware');

// Randevu oluştur
router.post('/', auth, async (req, res) => {
  const { petType, petName, serviceType, clinic, date, time } = req.body;

  if (!petType || !petName || !serviceType || !clinic || !date || !time) {
    return res.status(400).json({ message: 'Lütfen tüm alanları doldurun.' });
  }

  try {
    const existingAppointment = await Appointment.findOne({ clinic, date, time });
    if (existingAppointment) {
      return res.status(409).json({ message: 'Bu tarih ve saatte seçilen klinikte zaten bir randevu var.' });
    }

    const newAppointment = new Appointment({
      user: req.user.id,
      petType,
      petName,
      serviceType,
      clinic,
      date,
      time
    });

    await newAppointment.save();

    res.status(201).json({ message: 'Randevu başarıyla oluşturuldu.' });
  } catch (err) {
    res.status(500).json({ message: 'Sunucu hatası' });
  }
});

// Kullanıcının kendi randevularını getir
router.get('/my', auth, async (req, res) => {
  try {
    const appointments = await Appointment.find({ user: req.user.id }).sort({ date: 1, time: 1 });
    res.status(200).json(appointments);
  } catch (err) {
    res.status(500).json({ message: 'Randevular alınamadı' });
  }
});

// 🔹 Veterinerin kendi randevularını getir
router.get('/vet', auth, async (req, res) => {
  try {
    if (req.user.role !== 'vet') {
      return res.status(403).json({ message: 'Yetkisiz erişim' });
    }

    const appointments = await Appointment.find({ vet: req.user.id })
      .populate('user', 'name surname email') // hasta bilgisi için
      .sort({ date: 1, time: 1 });

    res.status(200).json(appointments);
  } catch (err) {
    res.status(500).json({ message: 'Veteriner randevuları alınamadı' });
  }
});
// Klinik (veteriner değil) giriş yapmışsa, kendine ait randevuları getir

router.get('/clinic', auth, vetMiddleware, async (req, res) => {
  try {
    const clinicName = req.user.clinicName;

    if (!clinicName) {
      return res.status(400).json({ message: 'Klinik adı bulunamadı' });
    }

    const appointments = await Appointment.find({ clinic: clinicName })
      .populate('user', 'name surname email')
      .sort({ date: 1, time: 1 });

    res.status(200).json(appointments);
  } catch (err) {
    res.status(500).json({ message: 'Sunucu hatası' });
  }
});
// Randevu durumunu güncelle
router.put('/:id/status', auth, vetMiddleware, async (req, res) => {
  try {
    const appointmentId = req.params.id;
    const { status } = req.body;

    if (!['active', 'completed', 'cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Geçersiz durum değeri' });
    }

    const updatedAppointment = await Appointment.findByIdAndUpdate(
      appointmentId,
      { status },
      { new: true }
    );

    if (!updatedAppointment) {
      return res.status(404).json({ message: 'Randevu bulunamadı' });
    }

    res.status(200).json({ message: 'Durum güncellendi', appointment: updatedAppointment });
  } catch (err) {
    res.status(500).json({ message: 'Sunucu hatası' });
  }
});

module.exports = router;


module.exports = router;
