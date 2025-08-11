const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const auth = require('../middleware/authMiddleware'); // ✅ doğrudan fonksiyon olarak alındı

// ✅ Sipariş oluştur (Ödeme sonrası çağrılacak)
router.post('/', auth, async (req, res) => {
  try {
    const { cartItems, totalAmount } = req.body;

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ message: 'Sepet boş olamaz' });
    }

    const newOrder = new Order({
      user: req.user.id,
      cartItems,
      totalAmount,
      paymentStatus: 'paid',
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    console.error('Sipariş oluşturma hatası:', error);
    res.status(500).json({ message: 'Sunucu hatası' });
  }
});

// ✅ Kullanıcının siparişlerini getir
router.get('/my-orders', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error('Siparişleri getirme hatası:', error);
    res.status(500).json({ message: 'Sunucu hatası' });
  }
});

module.exports = router;
