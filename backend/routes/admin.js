import express from 'express';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import { verifyAdmin } from '../middleware/auth.js';

const router = express.Router();

// ========== PRODUCT MANAGEMENT ==========

// Add new product
router.post('/products/add', verifyAdmin, async (req, res) => {
  try {
    const {
      code, name, description, longDescription, price, discountPrice,
      discount, category, fabric, color, design, size, blousePiece,
      images, mainImage, stock, deliveryInfo, whatsappNumber
    } = req.body;

    const product = new Product({
      code,
      name,
      description,
      longDescription,
      price,
      discountPrice,
      discount,
      category,
      fabric,
      color,
      design,
      size,
      blousePiece,
      images,
      mainImage,
      stock,
      deliveryInfo,
      whatsappNumber
    });

    await product.save();
    res.status(201).json({ message: 'Product added successfully', product });
  } catch (error) {
    res.status(500).json({ message: 'Error adding product', error: error.message });
  }
});

// Update product
router.put('/products/:id', verifyAdmin, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ message: 'Product updated', product });
  } catch (error) {
    res.status(500).json({ message: 'Error updating product', error: error.message });
  }
});

// Delete product
router.delete('/products/:id', verifyAdmin, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product', error: error.message });
  }
});

// Get all products (admin)
router.get('/products', verifyAdmin, async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching products', error: error.message });
  }
});

// ========== ORDER MANAGEMENT ==========

// Get all orders
router.get('/orders', verifyAdmin, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('userId', 'firstName lastName email phone')
      .populate('items.productId', 'name code price')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching orders', error: error.message });
  }
});

// Update order status
router.put('/orders/:id', verifyAdmin, async (req, res) => {
  try {
    const { orderStatus, trackingNumber } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus, trackingNumber, updatedAt: Date.now() },
      { new: true }
    );
    res.json({ message: 'Order updated', order });
  } catch (error) {
    res.status(500).json({ message: 'Error updating order', error: error.message });
  }
});

// Get dashboard stats
router.get('/stats', verifyAdmin, async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalRevenue = await Order.aggregate([
      { $group: { _id: null, total: { $sum: '$finalPrice' } } }
    ]);

    res.json({
      totalProducts,
      totalOrders,
      totalRevenue: totalRevenue[0]?.total || 0
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats', error: error.message });
  }
});

export default router;
