const Oil = require('../models/Oil');
const Car = require('../models/Car');

exports.addOil = async (req, res) => {
  const oil = new Oil(req.body);
  await oil.save();

  await Car.findByIdAndUpdate(req.body.carId, {
    lastOilKm: req.body.currentKm,
    nextOilKm: req.body.nextChangeKm
  });

  res.json(oil);
};

exports.getOilByCar = async (req, res) => {
  const oils = await Oil.find({ carId: req.params.carId }).sort({ createdAt: -1 });
  res.json(oils);
};

exports.deleteOil = async (req, res) => {
  await Oil.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Deleted' });
};