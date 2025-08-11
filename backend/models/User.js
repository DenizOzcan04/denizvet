const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  surname: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin', 'vet'], default: 'user' },
  clinicName: { type: String },  // Yeni alan eklendi
  address: { type: String , default:''}
});

module.exports = mongoose.model('User', userSchema);
