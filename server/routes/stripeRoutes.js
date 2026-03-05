const express = require('express');
const router = express.Router();
const { createCheckoutSession, verifySession } = require('../controllers/stripeController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.post('/create-checkout-session', createCheckoutSession);
router.get('/verify/:sessionId', verifySession);

module.exports = router;
