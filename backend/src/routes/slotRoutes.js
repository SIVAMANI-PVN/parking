const express = require('express');
const { getSlots, bookSlot, cancelBooking, getMySlot } = require('../controllers/slotController');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

router.get('/', getSlots);
router.post('/book/:slotId', bookSlot);
router.post('/cancel', cancelBooking);
router.get('/my', getMySlot);

module.exports = router;

