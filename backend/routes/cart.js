import express from 'express';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// In production, store cart in database or Redis
const carts = new Map();

// Add to cart
router.post('/add', verifyToken, async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.user.id;

    if (!carts.has(userId)) {
      carts.set(userId, []);
    }

    const cart = carts.get(userId);
    const existingItem = cart.find(item => item.productId === productId);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({ productId, quantity });
    }

    res.json({ message: 'Item added to cart', cart });
  } catch (error) {
    res.status(500).json({ message: 'Error adding to cart', error: error.message });
  }
});

// Get cart
router.get('/', verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const cart = carts.get(userId) || [];
    res.json({ cart });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching cart', error: error.message });
  }
});

// Remove from cart
router.delete('/remove/:productId', verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;

    const cart = carts.get(userId) || [];
    const updatedCart = cart.filter(item => item.productId !== productId);
    carts.set(userId, updatedCart);

    res.json({ message: 'Item removed from cart', cart: updatedCart });
  } catch (error) {
    res.status(500).json({ message: 'Error removing from cart', error: error.message });
  }
});

// Clear cart
router.delete('/clear', verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;
    carts.set(userId, []);
    res.json({ message: 'Cart cleared' });
  } catch (error) {
    res.status(500).json({ message: 'Error clearing cart', error: error.message });
  }
});

export default router;
