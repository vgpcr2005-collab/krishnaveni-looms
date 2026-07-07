import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const sampleProducts = [
  {
    code: 'KL-SILK-001',
    name: 'Royal Blue Silk Saree',
    description: 'Elegant royal blue silk saree with intricate gold zari work',
    longDescription: 'A stunning royal blue silk saree perfect for weddings and special occasions. Features traditional zari work and beautiful border design.',
    price: 8999,
    discountPrice: 7199,
    discount: 20,
    category: 'Silk',
    fabric: 'Pure Silk',
    color: ['Royal Blue', 'Gold'],
    design: 'Zari Work',
    size: {
      fall: '0.8m',
      pico: '0.4m',
      blouse: '1.2m'
    },
    blousePiece: {
      included: true,
      material: 'Silk',
      color: 'Gold'
    },
    images: [
      'https://via.placeholder.com/400?text=Royal+Blue+Silk',
      'https://via.placeholder.com/400?text=Silk+Detail+1',
      'https://via.placeholder.com/400?text=Silk+Detail+2'
    ],
    mainImage: 'https://via.placeholder.com/400?text=Royal+Blue+Silk',
    stock: 15,
    availability: 'In Stock',
    rating: 4.5,
    reviewCount: 23,
    whatsappNumber: '+919876543210',
    deliveryInfo: 'Free shipping on orders above ₹5000',
    isActive: true
  },
  {
    code: 'KL-COTTON-001',
    name: 'Pure White Cotton Saree',
    description: 'Traditional white cotton saree with red border',
    longDescription: 'A classic pure white cotton saree with a traditional red border. Perfect for daily wear and celebrations.',
    price: 3999,
    discountPrice: 3299,
    discount: 15,
    category: 'Cotton',
    fabric: 'Pure Cotton',
    color: ['White', 'Red'],
    design: 'Traditional Border',
    size: {
      fall: '0.8m',
      pico: '0.4m',
      blouse: '1.2m'
    },
    blousePiece: {
      included: true,
      material: 'Cotton',
      color: 'White'
    },
    images: [
      'https://via.placeholder.com/400?text=White+Cotton',
      'https://via.placeholder.com/400?text=Cotton+Detail+1',
      'https://via.placeholder.com/400?text=Cotton+Detail+2'
    ],
    mainImage: 'https://via.placeholder.com/400?text=White+Cotton',
    stock: 25,
    availability: 'In Stock',
    rating: 4.2,
    reviewCount: 18,
    whatsappNumber: '+919876543210',
    deliveryInfo: 'Free shipping on orders above ₹5000',
    isActive: true
  },
  {
    code: 'KL-PATTU-001',
    name: 'Maroon Pattu Saree',
    description: 'Rich maroon pattu saree with gold zari borders',
    longDescription: 'A gorgeous maroon pattu saree with intricate gold zari borders. Ideal for weddings and festive celebrations.',
    price: 6999,
    discountPrice: 5499,
    discount: 21,
    category: 'Pattu',
    fabric: 'Silk-Cotton Blend',
    color: ['Maroon', 'Gold'],
    design: 'Zari Borders',
    size: {
      fall: '0.8m',
      pico: '0.4m',
      blouse: '1.2m'
    },
    blousePiece: {
      included: true,
      material: 'Silk',
      color: 'Maroon'
    },
    images: [
      'https://via.placeholder.com/400?text=Maroon+Pattu',
      'https://via.placeholder.com/400?text=Pattu+Detail+1',
      'https://via.placeholder.com/400?text=Pattu+Detail+2'
    ],
    mainImage: 'https://via.placeholder.com/400?text=Maroon+Pattu',
    stock: 10,
    availability: 'In Stock',
    rating: 4.7,
    reviewCount: 31,
    whatsappNumber: '+919876543210',
    deliveryInfo: 'Free shipping on orders above ₹5000',
    isActive: true
  },
  {
    code: 'KL-BRIDAL-001',
    name: 'Grand Bridal Saree - Crimson',
    description: 'Luxurious crimson bridal saree with extensive embroidery',
    longDescription: 'A breathtaking crimson bridal saree featuring extensive zari embroidery, pearls, and beadwork. Perfect for your special day.',
    price: 24999,
    discountPrice: 19999,
    discount: 20,
    category: 'Bridal',
    fabric: 'Premium Silk',
    color: ['Crimson', 'Gold'],
    design: 'Heavy Embroidery',
    size: {
      fall: '0.8m',
      pico: '0.4m',
      blouse: '1.2m'
    },
    blousePiece: {
      included: true,
      material: 'Premium Silk',
      color: 'Gold'
    },
    images: [
      'https://via.placeholder.com/400?text=Crimson+Bridal',
      'https://via.placeholder.com/400?text=Bridal+Detail+1',
      'https://via.placeholder.com/400?text=Bridal+Detail+2'
    ],
    mainImage: 'https://via.placeholder.com/400?text=Crimson+Bridal',
    stock: 5,
    availability: 'In Stock',
    rating: 5,
    reviewCount: 42,
    whatsappNumber: '+919876543210',
    deliveryInfo: 'Express delivery available',
    isActive: true
  },
  {
    code: 'KL-DAILY-001',
    name: 'Casual Green Cotton Saree',
    description: 'Light green cotton saree for everyday wear',
    longDescription: 'A comfortable and elegant light green cotton saree perfect for daily wear, office, and casual gatherings.',
    price: 2999,
    discountPrice: 2399,
    discount: 20,
    category: 'Daily Wear',
    fabric: 'Cotton',
    color: ['Light Green'],
    design: 'Simple',
    size: {
      fall: '0.8m',
      pico: '0.4m',
      blouse: '1.2m'
    },
    blousePiece: {
      included: true,
      material: 'Cotton',
      color: 'Light Green'
    },
    images: [
      'https://via.placeholder.com/400?text=Green+Cotton',
      'https://via.placeholder.com/400?text=Daily+Detail+1',
      'https://via.placeholder.com/400?text=Daily+Detail+2'
    ],
    mainImage: 'https://via.placeholder.com/400?text=Green+Cotton',
    stock: 30,
    availability: 'In Stock',
    rating: 4.3,
    reviewCount: 15,
    whatsappNumber: '+919876543210',
    deliveryInfo: 'Free shipping on orders above ₹5000',
    isActive: true
  },
  {
    code: 'KL-FANCY-001',
    name: 'Fancy Purple Saree with Sequins',
    description: 'Modern purple saree with sequin embellishments',
    longDescription: 'A trendy purple saree with beautiful sequin work and modern design. Perfect for parties and celebrations.',
    price: 5499,
    discountPrice: 4199,
    discount: 24,
    category: 'Fancy',
    fabric: 'Cotton Silk Blend',
    color: ['Purple', 'Silver'],
    design: 'Sequin Work',
    size: {
      fall: '0.8m',
      pico: '0.4m',
      blouse: '1.2m'
    },
    blousePiece: {
      included: true,
      material: 'Silk',
      color: 'Purple'
    },
    images: [
      'https://via.placeholder.com/400?text=Purple+Fancy',
      'https://via.placeholder.com/400?text=Fancy+Detail+1',
      'https://via.placeholder.com/400?text=Fancy+Detail+2'
    ],
    mainImage: 'https://via.placeholder.com/400?text=Purple+Fancy',
    stock: 12,
    availability: 'In Stock',
    rating: 4.4,
    reviewCount: 20,
    whatsappNumber: '+919876543210',
    deliveryInfo: 'Free shipping on orders above ₹5000',
    isActive: true
  },
  {
    code: 'KL-FESTIVAL-001',
    name: 'Festival Orange Saree',
    description: 'Vibrant orange saree for festival celebrations',
    longDescription: 'A vibrant and cheerful orange saree with traditional motifs. Perfect for Diwali and other festival celebrations.',
    price: 4499,
    discountPrice: 3599,
    discount: 20,
    category: 'Festival',
    fabric: 'Cotton',
    color: ['Orange', 'Red'],
    design: 'Traditional Motifs',
    size: {
      fall: '0.8m',
      pico: '0.4m',
      blouse: '1.2m'
    },
    blousePiece: {
      included: true,
      material: 'Cotton',
      color: 'Orange'
    },
    images: [
      'https://via.placeholder.com/400?text=Orange+Festival',
      'https://via.placeholder.com/400?text=Festival+Detail+1',
      'https://via.placeholder.com/400?text=Festival+Detail+2'
    ],
    mainImage: 'https://via.placeholder.com/400?text=Orange+Festival',
    stock: 20,
    availability: 'In Stock',
    rating: 4.6,
    reviewCount: 28,
    whatsappNumber: '+919876543210',
    deliveryInfo: 'Free shipping on orders above ₹5000',
    isActive: true
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/krishnaveni_looms');
    console.log('✓ MongoDB connected');

    // Clear existing products
    await Product.deleteMany({});
    console.log('✓ Cleared existing products');

    // Insert sample products
    const result = await Product.insertMany(sampleProducts);
    console.log(`✓ Added ${result.length} sample products`);

    console.log('\n✓ Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('✗ Error seeding database:', error.message);
    process.exit(1);
  }
}

// Run the seed
seedDatabase();
