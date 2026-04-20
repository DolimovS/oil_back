const mongoose = require('mongoose');

const oilSchema = new mongoose.Schema({
  carId: { type: mongoose.Schema.Types.ObjectId, ref: 'Car' },
  oilName: String,
  price: Number,
  currentKm: Number,
  nextChangeKm: Number
}, { timestamps: true });

module.exports = mongoose.model('Oil', oilSchema);