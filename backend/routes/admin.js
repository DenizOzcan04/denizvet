const express = require('express');
const User = require('../models/User');
const Appointment = require('../models/Appointment');
const Product = require('../models/Product');
const Blog = require('../models/Blog'); // ✅ Blog modeli eklendi
const auth = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

const router = express.Router();

// Admin yetkisi gerektiren rotalar için auth + adminMiddleware kullanıyoruz
router.use(auth);
router.use(adminMiddleware);

// 1. Kullanıcıları listele
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: 'Kullanıcılar getirilemedi.' });
  }
});

// 2. Kullanıcı sil
router.delete('/users/:id', async (req, res) => {
  try {
    const userId = req.params.id;
    const deletedUser = await User.findByIdAndDelete(userId);
    if (!deletedUser) return res.status(404).json({ message: 'Kullanıcı bulunamadı.' });

    res.status(200).json({ message: 'Kullanıcı silindi.' });
  } catch (err) {
    res.status(500).json({ message: 'Kullanıcı silinemedi.' });
  }
});

// 3. Randevuları listele (kullanıcı bilgisi dahil)
router.get('/appointments', async (req, res) => {
  try {
    const appointments = await Appointment.find().populate('user', 'name surname');
    res.status(200).json(appointments);
  } catch (err) {
    res.status(500).json({ message: 'Randevular getirilemedi.' });
  }
});

// 4. Randevu iptal et (sil)
router.delete('/appointments/:id', async (req, res) => {
  try {
    const appointmentId = req.params.id;
    const deletedAppointment = await Appointment.findByIdAndDelete(appointmentId);
    if (!deletedAppointment) return res.status(404).json({ message: 'Randevu bulunamadı.' });

    res.status(200).json({ message: 'Randevu iptal edildi.' });
  } catch (err) {
    res.status(500).json({ message: 'Randevu iptal edilemedi.' });
  }
});

// 5. Ürünleri listele
router.get('/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: 'Ürünler getirilemedi.' });
  }
});

// 6. Ürün ekle
router.post('/products', async (req, res) => {
  try {
    const { name, description, price } = req.body;
    const newProduct = new Product({ name, description, price });
    await newProduct.save();

    res.status(201).json({ message: 'Ürün eklendi.', product: newProduct });
  } catch (err) {
    res.status(500).json({ message: 'Ürün eklenemedi.' });
  }
});

// 7. Ürün sil
router.delete('/products/:id', async (req, res) => {
  try {
    const productId = req.params.id;
    const deletedProduct = await Product.findByIdAndDelete(productId);
    if (!deletedProduct) return res.status(404).json({ message: 'Ürün bulunamadı.' });

    res.status(200).json({ message: 'Ürün silindi.' });
  } catch (err) {
    res.status(500).json({ message: 'Ürün silinemedi.' });
  }
});

// 8. Ürün güncelle
router.put('/products/:id', async (req, res) => {
  try {
    const productId = req.params.id;
    const { name, description, price } = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      { name, description, price },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: 'Ürün bulunamadı.' });
    }

    res.status(200).json({ message: 'Ürün güncellendi.', product: updatedProduct });
  } catch (err) {
    res.status(500).json({ message: 'Ürün güncellenemedi.' });
  }
});

// ✅ 9. Blog yazısı güncelle
router.put('/blogs/:id', async (req, res) => {
  const { title, content } = req.body;
  try {
    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { new: true }
    );
    if (!blog) {
      return res.status(404).json({ message: 'Blog bulunamadı.' });
    }
    res.status(200).json(blog);
  } catch (err) {
    res.status(500).json({ message: 'Blog güncellenemedi.' });
  }
});

module.exports = router;
