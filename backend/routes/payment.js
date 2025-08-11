const express = require('express');
const router = express.Router();
const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const Order = require('../models/Order');

// ✅ Checkout session oluşturma
router.post('/create-checkout-session', async (req, res) => {
  try {
    const { items, userId } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Ürün listesi boş' });
    }

    const line_items = items.map((item) => ({
      price_data: {
        currency: 'try',
        product_data: {
          name: item.name,
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));

    const totalAmount = items.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items,
      metadata: {
         userId,
         cartItems: JSON.stringify(items.map(item => ({
         productId: item._id,
         name: item.name,
         price: item.price,
        quantity: item.quantity,
         image: item.image || ''
  }))),
  totalAmount,
      },
      success_url: 'https://denizozcan.net/success',
      cancel_url: 'https://denizozcan.net/cancel',
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error('Checkout session oluşturulurken hata:', error);
    res.status(500).json({ error: 'Bir hata oluştu.' });
  }
});

// ✅ Stripe Webhook – Ödeme sonrası sipariş oluşturma
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    console.error(`⚠️ Webhook Hatası: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;

    try {
      const cartItems = JSON.parse(session.metadata.cartItems);
      const totalAmount = parseFloat(session.metadata.totalAmount);
      const userId = session.metadata.userId;

      await Order.create({
        user: userId,
        cartItems,
        totalAmount,
        paymentStatus: 'paid',
      });

      console.log('✅ Webhook ile sipariş veritabanına kaydedildi.');
    } catch (err) {
      console.error('❌ Sipariş kaydederken hata:', err);
    }
  }

  res.json({ received: true });
});

module.exports = router;
