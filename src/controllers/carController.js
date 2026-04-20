const Car = require('../models/Car');

exports.getCars = async (req, res) => {
  const { filter, search } = req.query;

  let query = { userId: req.user.id };

  if (search) {
    query.$or = [
      { ownerName: { $regex: search, $options: 'i' } },
      { ownerPhone: { $regex: search, $options: 'i' } },
      { carName: { $regex: search, $options: 'i' } },
      { carNumber: { $regex: search, $options: 'i' } }
    ];
  }

  let cars = await Car.find(query).sort({ createdAt: -1 });

  if (filter === 'due') {
    cars = cars.filter(c => c.lastOilKm >= c.nextOilKm);
  }

  res.json(cars);
};

exports.getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({ message: 'Car topilmadi' });
    }

    res.json(car);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createCar = async (req, res) => {
  const car = new Car({ ...req.body, userId: req.user.id });
  await car.save();
  res.json(car);
};

exports.updateCar = async (req, res) => {
  const car = await Car.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(car);
};

exports.deleteCar = async (req, res) => {
  await Car.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Deleted' });
};