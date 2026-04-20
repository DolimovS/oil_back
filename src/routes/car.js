const router = require('express').Router();
const auth = require('../middleware/auth');
const ctrl = require('../controllers/carController');

router.get('/', auth, ctrl.getCars);
router.post('/', auth, ctrl.createCar);
router.put('/:id', auth, ctrl.updateCar);
router.delete('/:id', auth, ctrl.deleteCar);
router.get('/:id', auth, ctrl.getCarById);
module.exports = router;