const express = require('express');
const { SUBSCRIPTION_PRICE } = require('../config/subscription');

const router = express.Router();

// @route   GET /api/subscription/price
// @desc    Get subscription price
// @access  Public
router.get('/price', (req, res) => {
  res.json({ price: SUBSCRIPTION_PRICE });
});

module.exports = router;

