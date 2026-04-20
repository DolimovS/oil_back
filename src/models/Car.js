const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  ownerName: String,
  ownerPhone: String,
  carName: String,
  carNumber: String,
  lastOilKm: Number,
  nextOilKm: Number
}, { timestamps: true });

module.exports = mongoose.model('Car', carSchema);