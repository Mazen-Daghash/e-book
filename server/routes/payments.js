const express = require('express');
const Payment = require('../models/Payment');
const User = require('../models/User');
const { protect } = require('../middleware/auth');
const { SUBSCRIPTION_PRICE } = require('../config/subscription');

const router = express.Router();

// @route   POST /api/payments/create
// @desc    Create a subscription payment request
// @access  Private
router.post('/create', protect, async (req, res) => {
  try {
    const { paymentReference } = req.body;
    
    // Use subscription price (ignore any amount sent from client for security)
    const amount = SUBSCRIPTION_PRICE;

    // Generate transaction ID
    const transactionId = `TXN${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Create payment record
    const payment = await Payment.create({
      user: req.user._id,
      amount,
      transactionId,
      paymentReference: paymentReference || null,
      status: 'pending',
    });

    // Update user payment status
    await User.findByIdAndUpdate(req.user._id, {
      paymentStatus: 'pending',
      paymentReference: paymentReference || null,
    });

    res.status(201).json({
      payment,
      message: 'Payment reference submitted successfully. Please wait for admin activation.',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/payments/webhook
// @desc    InstaPay payment webhook
// @access  Public (should be secured with webhook secret in production)
router.post('/webhook', async (req, res) => {
  try {
    const { transactionId, status, paymentReference } = req.body;

    // Find payment by transaction ID
    const payment = await Payment.findOne({ transactionId });
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    // Update payment status
    payment.status = status === 'success' ? 'completed' : 'failed';
    payment.paymentData = req.body;
    await payment.save();

    // If payment is completed, update user but don't activate yet (admin will activate)
    if (payment.status === 'completed') {
      await User.findByIdAndUpdate(payment.user, {
        paymentStatus: 'paid',
        paymentReference: paymentReference || payment.paymentReference,
        paymentDate: new Date(),
      });
    }

    res.json({ message: 'Webhook processed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/payments/my-payments
// @desc    Get user's payment history
// @access  Private
router.get('/my-payments', protect, async (req, res) => {
  try {
    const payments = await Payment.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

