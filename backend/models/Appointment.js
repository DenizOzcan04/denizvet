const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Randevuyu oluşturan kullanıcı
  vet: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // 🔹 Veteriner (yeni eklendi)
  petType: { type: String, required: true },
  petName: { type: String, required: true },
  serviceType: { type: String, required: true },
  clinic: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  status: {
    type: String,
    enum: ['active', 'completed', 'cancelled'], // 🔹 Durum takibi için opsiyonel
    default: 'active'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Appointment', appointmentSchema);
