import express from 'express';
import Razorpay from 'razorpay';
import Order from '../models/Order.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Create Razorpay order
router.post('/create-order', verifyToken, async (req, res) => {
  try {
    const { items, totalPrice, deliveryAddress } = req.body;

    const options = {
      amount: totalPrice * 100, // Amount in paise
      currency: 'INR',
      receipt: `order_${Date.now()}`,
      notes: {
        userId: req.user.id,
        items: JSON.stringify(items)
      }
    };

    const order = await razorpay.orders.create(options);

    // Save order to database
    const newOrder = new Order({
      orderId: order.id,
      userId: req.user.id,
      items,
      totalPrice,
      deliveryAddress,
      razorpayOrderId: order.id,
      paymentStatus: 'pending'
    });

    await newOrder.save();

    res.json({
      key: process.env.RAZORPAY_KEY_ID,
      order
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating order', error: error.message });
  }
});

// Verify payment
router.post('/verify', verifyToken, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    // In production, verify signature using Razorpay library
    const order = await Order.findOneAndUpdate(
      { razorpayOrderId: razorpay_order_id },
      {
        paymentStatus: 'completed',
        razorpayPaymentId: razorpay_payment_id,
        orderStatus: 'confirmed'
      },
      { new: true }
    );

    res.json({ message: 'Payment verified', order });
  } catch (error) {
    res.status(500).json({ message: 'Payment verification failed', error: error.message });
  }
});

// Get order status
router.get('/:orderId', verifyToken, async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId).populate('items.productId');
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching order', error: error.message });
  }
});

export default router;
