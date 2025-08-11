const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

// ✅ DEBUG endpoint (geçici test için)
router.post('/debug', (req, res) => {
  console.log('🧪 /debug endpoint çağrıldı');
  console.log('📦 Gelen req.body:', req.body);
  res.json({ message: 'Debug başarılı', body: req.body });
});

// ✅ Kayıt
router.post('/signup', async (req, res) => {
  const { name, surname, email, password } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'Bu e-posta ile bir kullanıcı zaten kayıtlı.' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, surname, email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: 'Kayıt başarılı!' });
  } catch (err) {
    console.error('❌ Signup hatası:', err);
    res.status(500).json({ message: 'Sunucu hatası' });
  }
});

// ✅ Giriş (Login)
router.post('/login', async (req, res) => {
  console.log('📥 /login endpoint çağrıldı');
  console.log('👉 Gelen req.body:', req.body);

  const email = req.body.email?.trim().toLowerCase(); // normalize
const password = req.body.password;

try {
  const user = await User.findOne({
    email: { $regex: new RegExp('^' + email + '$', 'i') } // case-insensitive sorgu
  });
    if (!user) return res.status(404).json({ message: 'Kullanıcı bulunamadı.' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Şifre hatalı.' });

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
        email: user.email,
        clinicName: user.clinicName
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.status(200).json({ message: 'Giriş başarılı!', token });
  } catch (err) {
    console.error('❌ Login hatası:', err);
    res.status(500).json({ message: 'Sunucu hatası' });
  }
});

// ✅ Korumalı rota
router.get('/secret', auth, (req, res) => {
  res.json({ message: `Hoş geldin kullanıcı ID: ${req.user.id}, rolün: ${req.user.role}` });
});

// ✅ Profil Bilgilerini Getir
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'Kullanıcı bulunamadı.' });

    res.status(200).json({
      name: user.name,
      surname: user.surname,
      email: user.email,
      address: user.address,
      role: user.role
    });
  } catch (err) {
    console.error('❌ Profil getirme hatası:', err);
    res.status(500).json({ message: 'Sunucu hatası' });
  }
});

// ✅ Profil Güncelle
router.put('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'Kullanıcı bulunamadı.' });

    const { name, surname, address } = req.body;

    if (name !== undefined) user.name = name;
    if (surname !== undefined) user.surname = surname;
    if (address !== undefined) user.address = address;

    await user.save();

    res.status(200).json({
      name: user.name,
      surname: user.surname,
      email: user.email,
      address: user.address,
      role: user.role,
    });
  } catch (err) {
    console.error('❌ Profil güncelleme hatası:', err);
    res.status(500).json({ message: 'Profil güncellenemedi' });
  }
});
// 🔍 Kullanıcıları listelemek için geçici route
router.get('/all-users', async (req, res) => {
  try {
    const users = await User.find({});
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Kullanıcılar alınamadı', error: err });
  }
});

module.exports = router;
