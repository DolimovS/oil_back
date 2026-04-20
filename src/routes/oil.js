const router = require('express').Router();
const auth = require('../middleware/auth');
const ctrl = require('../controllers/oilController');

router.post('/', auth, ctrl.addOil);
router.get('/:carId', auth, ctrl.getOilByCar);
router.delete('/:id', auth, ctrl.deleteOil);

module.exports = router;