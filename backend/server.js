const express = require('express'); 
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();

// ✅ Webhook route'u hariç tüm rotalar için JSON parser
app.use((req, res, next) => {
  if (req.originalUrl === '/api/payment/webhook') {
    next(); // Webhook için raw body gerekiyor
  } else {
    bodyParser.json()(req, res, next); // body-parser daha güvenlidir
  }
});

// ✅ CORS
app.use(cors({
  origin: ['http://localhost:3000', 'https://denizozcan.net'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));

// ✅ Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/payment', require('./routes/payment'));
app.use('/api/appointments', require('./routes/appointments'));
app.use('/api/products', require('./routes/products'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/chat', require('./routes/chat'));
app.use('/api/blogs', require('./routes/blogs'));
app.use('/api/orders', require('./routes/order')); // ✅ Order route eklendi

// ✅ DB ve Sunucu başlat
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log('✅ MongoDB bağlantısı başarılı.');

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      if (process.env.NODE_ENV === 'production') {
        console.log(`🚀 Sunucu production ortamında çalışıyor.`);
      } else {
        console.log(`🚀 Sunucu local ortamda çalışıyor: http://localhost:${PORT}`);
      }
    });
  })
  .catch((err) => console.error('❌ MongoDB bağlantı hatası:', err));
