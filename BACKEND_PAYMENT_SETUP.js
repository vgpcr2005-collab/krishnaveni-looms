// Backend Payment Integration Guide for Stripe

// 1. Install Stripe package
// npm install stripe

// 2. Add these routes to your backend (backend/routes/payment.js)

const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const router = express.Router();

// Create Payment Intent
router.post('/stripe/intent', async (req, res) => {
  try {
    const { amount } = req.body;
    
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Amount in paise
      currency: 'inr',
      metadata: {
        items: JSON.stringify(req.body.items),
      }
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
      success: true
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Process Payment
router.post('/stripe', async (req, res) => {
  try {
    const { amount, paymentMethodId, items, deliveryAddress } = req.body;
    
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: 'inr',
      payment_method: paymentMethodId,
      confirm: true,
      metadata: {
        items: JSON.stringify(items),
        address: JSON.stringify(deliveryAddress)
      }
    });

    if (paymentIntent.status === 'succeeded') {
      // Create order in database
      // const order = await Order.create({...})
      
      res.json({
        success: true,
        message: 'Payment successful',
        orderId: 'ORDER_ID' // Return actual order ID
      });
    } else {
      res.status(400).json({
        success: false,
        message: 'Payment failed'
      });
    }
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Webhook to handle Stripe events (optional but recommended)
router.post('/webhook', express.raw({type: 'application/json'}), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  switch (event.type) {
    case 'payment_intent.succeeded':
      console.log('Payment succeeded');
      // Update order status in database
      break;
    case 'payment_intent.payment_failed':
      console.log('Payment failed');
      // Handle failed payment
      break;
  }

  res.json({received: true});
});

module.exports = router;

// 3. Update your backend index.js or server.js
// Add to your app setup:
const paymentRoutes = require('./routes/payment');
app.use('/api/payment', paymentRoutes);

// 4. Add environment variables to backend .env:
// STRIPE_PUBLIC_KEY=pk_test_YOUR_KEY
// STRIPE_SECRET_KEY=sk_test_YOUR_SECRET_KEY
// STRIPE_WEBHOOK_SECRET=whsec_YOUR_WEBHOOK_SECRET

// 5. Update your frontend API calls (api/api.js):
export const paymentAPI = {
  createStripePaymentIntent: (data) =>
    instance.post('/payment/stripe/intent', data),
  processStripePayment: (data) =>
    instance.post('/payment/stripe', data),
};

// 6. Test the integration
// Use Stripe test cards:
// 4242 4242 4242 4242 - Success
// 4000 0000 0000 0002 - Decline
// 4000 0025 0000 3155 - Requires authentication
