import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  description: String,
  longDescription: String,
  price: {
    type: Number,
    required: true
  },
  discountPrice: Number,
  discount: Number,
  category: {
    type: String,
    enum: ['Silk', 'Cotton', 'Pattu', 'Fancy', 'Bridal', 'Daily Wear', 'Festival'],
    required: true
  },
  fabric: String,
  color: [String],
  design: String,
  size: {
    fall: String,
    pico: String,
    blouse: String
  },
  blousePiece: {
    included: Boolean,
    material: String,
    color: String
  },
  images: [String],
  mainImage: String,
  stock: {
    type: Number,
    default: 0
  },
  availability: String,
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviewCount: {
    type: Number,
    default: 0
  },
  whatsappNumber: String,
  deliveryInfo: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  isActive: {
    type: Boolean,
    default: true
  }
});

export default mongoose.model('Product', productSchema);
