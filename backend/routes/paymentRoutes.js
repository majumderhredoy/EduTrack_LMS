const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const { protect } = require('../middleware/authMiddleware');

// @POST /api/payment/checkout
router.post('/checkout', protect, asyncHandler(async (req, res) => {
    // Simulated payment for demo
    const fakePaymentId = `demo_pay_mysql_${Date.now()}`;
    res.status(201).json({
        message: 'Payment successful! Enrolled in MySQL database.',
        paymentId: fakePaymentId
    });
}));

module.exports = router;
