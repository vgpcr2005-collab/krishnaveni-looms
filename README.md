# Krishnaveni Looms - E-Commerce Website
## Professional Online Saree Shopping Platform

A complete full-stack e-commerce solution for selling premium sarees online with integrated payment processing, admin panel, and customer management.

---

## 🎯 Project Overview

**Krishnaveni Looms** is a professionally designed e-commerce platform for saree retailers featuring:
- Beautiful, responsive UI with traditional Indian design aesthetic
- Comprehensive product management system
- Secure user authentication and authorization
- Integrated payment gateway (Razorpay)
- Complete order tracking system
- Admin panel for daily product uploads
- Customer reviews and ratings
- Wishlist and cart functionality

---

## 🏗️ Project Structure

```
krishnaveni-looms/
├── frontend/                    # React.js frontend application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/                 # API integration
│   │   │   └── api.js
│   │   ├── components/          # Reusable components
│   │   │   ├── Navbar.js
│   │   │   └── ProductCard.js
│   │   ├── context/             # Context API (Auth)
│   │   │   └── AuthContext.js
│   │   ├── pages/               # Page components
│   │   │   ├── HomePage.js
│   │   │   ├── ProductListing.js
│   │   │   ├── ProductDetail.js
│   │   │   ├── Cart.js
│   │   │   ├── Checkout.js
│   │   │   ├── OrdersPage.js
│   │   │   ├── Contact.js
│   │   │   ├── Auth.js
│   │   │   └── AdminPanel.jsx
│   │   ├── styles/              # CSS stylesheets
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── .env
│
├── backend/                     # Node.js/Express backend
│   ├── middleware/
│   │   └── auth.js              # JWT authentication
│   ├── models/                  # MongoDB schemas
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   └── Review.js
│   ├── routes/                  # API endpoints
│   │   ├── auth.js              # User authentication
│   │   ├── products.js          # Product listing & search
│   │   ├── cart.js              # Cart management
│   │   ├── orders.js            # Order tracking
│   │   ├── payment.js           # Razorpay integration
│   │   ├── reviews.js           # Customer reviews
│   │   └── admin.js             # Admin operations
│   ├── server.js                # Express app setup
│   ├── package.json
│   └── .env.example
│
├── admin/                       # Admin panel (optional separate app)
│
├── database/                    # Database schemas
│   └── schema.sql
│
├── README.md                    # This file
├── SETUP.md                     # Detailed setup instructions
└── API_DOCS.md                  # API documentation

```

---

## 💻 Technology Stack

### Frontend
- **React.js 18** - UI framework
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **React Icons** - Icon library
- **CSS3** - Styling with custom design system

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **Razorpay** - Payment gateway
- **Bcrypt** - Password encryption
- **Multer** - File uploads
- **CORS** - Cross-origin requests

### Deployment Ready
- Docker support
- Environment-based configuration
- Error handling and logging
- Security best practices

---

## 🎨 Design Features

### Color Scheme
- **Primary**: Maroon (#8B1538) - Trust & Elegance
- **Secondary**: Gold (#D4AF37) - Premium & Royalty
- **Accent**: Cream (#F5E6D3) - Sophistication
- **Dark**: Deep Green (#1a4d2e) - Nature & Tradition

### Responsive Design
- Mobile-first approach
- Fully responsive UI
- Touch-friendly controls
- Optimized images

---

## 📋 Features

### 1. User Features
✅ User Registration & Login (mobile number, email)
✅ Profile Management
✅ Product Browsing with Advanced Filters
✅ Product Search
✅ Shopping Cart
✅ Wishlist
✅ Secure Checkout
✅ Order Tracking
✅ Review & Rating System
✅ WhatsApp Inquiry Option
✅ Multiple Payment Methods

### 2. Product Management
✅ Detailed Product Information
✅ Multiple Images per Product
✅ Dynamic Pricing & Discounts
✅ Stock Management
✅ Fabric & Color Filters
✅ Size/Fall/Pico Details
✅ Blouse Piece Information
✅ Delivery Information

### 3. Admin Features
✅ Daily Product Upload
✅ Bulk Product Management
✅ Order Management
✅ Order Status Tracking
✅ Customer Management
✅ Sales Analytics
✅ Dashboard with Statistics

### 4. Payment System
✅ Razorpay Integration
✅ UPI Support
✅ Debit/Credit Card
✅ Net Banking
✅ Wallet
✅ Cash on Delivery (COD)
✅ Coupon Code Support

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- MongoDB (v4.4+)
- npm or yarn
- Git

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Configure .env with your settings

# Start development server
npm run dev

# Server runs on http://localhost:5000
```

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env file
echo 'REACT_APP_API_URL=http://localhost:5000/api' > .env

# Start development server
npm start

# Website runs on http://localhost:3000
```

### Database Setup

1. **Install MongoDB** on your system
2. **Start MongoDB service**:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS (Homebrew)
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   ```

3. **MongoDB Connection**:
   - Default: `mongodb://localhost:27017/krishnaveni_looms`
   - Update in backend `.env` if different

---

## 🔐 Configuration

### Backend .env Setup
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/krishnaveni_looms
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d

EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM=noreply@krishnavenlooms.com

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

ADMIN_SECRET=secure_admin_password_change_this
CORS_ORIGIN=http://localhost:3000,http://localhost:3001
```

### Get Razorpay Credentials
1. Visit [Razorpay Dashboard](https://dashboard.razorpay.com/)
2. Sign up for an account
3. Go to Settings → API Keys
4. Copy Key ID and Key Secret
5. Add to your `.env` file

---

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register      - User registration
POST   /api/auth/login          - User login
GET    /api/auth/me             - Get current user
PUT    /api/auth/update-profile - Update profile
```

### Products
```
GET    /api/products            - Get all products (with filters)
GET    /api/products/:id        - Get product details
GET    /api/products/arrivals/latest  - Get latest arrivals
GET    /api/products/bestsellers/top  - Get best sellers
```

### Cart
```
POST   /api/cart/add            - Add to cart
GET    /api/cart                - Get cart items
DELETE /api/cart/remove/:id     - Remove from cart
DELETE /api/cart/clear          - Clear cart
```

### Orders
```
GET    /api/orders/my-orders    - Get user orders
GET    /api/orders/:id          - Get order details
POST   /api/orders/:id/cancel   - Cancel order
```

### Payment
```
POST   /api/payment/create-order    - Create Razorpay order
POST   /api/payment/verify          - Verify payment
```

### Reviews
```
POST   /api/reviews/add             - Add product review
GET    /api/reviews/product/:id     - Get product reviews
```

### Admin
```
POST   /api/admin/products/add      - Add new product
PUT    /api/admin/products/:id      - Update product
DELETE /api/admin/products/:id      - Delete product
GET    /api/admin/products          - Get all products
GET    /api/admin/orders            - Get all orders
PUT    /api/admin/orders/:id        - Update order status
GET    /api/admin/stats             - Get dashboard stats
```

---

## 📝 Database Schema

### User Collection
- Email, Phone, Password
- Name, Addresses
- Wishlist, Orders
- Created Date

### Product Collection
- Code, Name, Description
- Price, Discount
- Category, Fabric, Color
- Images, Stock
- Rating, Reviews
- Delivery Info

### Order Collection
- Order ID, User ID
- Items, Total Price
- Shipping Address
- Payment Status
- Order Status
- Razorpay Reference

### Review Collection
- Product ID, User ID
- Rating, Comment
- Images, Helpful Count
- Created Date

---

## 🛠️ Running the Application

### Development Mode (All Services)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

**Terminal 3 - MongoDB:**
```bash
# Keep MongoDB service running
# Windows: net start MongoDB
# macOS: brew services start mongodb-community
# Linux: sudo systemctl status mongod
```

### Production Build

**Frontend:**
```bash
cd frontend
npm run build
```

**Backend:**
```bash
cd backend
# Set NODE_ENV=production in .env
npm start
```

---

## 🔐 Security Features

✅ Password Hashing (bcrypt)
✅ JWT Authentication
✅ Admin Secret Key
✅ CORS Configuration
✅ Input Validation
✅ Error Handling
✅ Secure Payment Processing
✅ Data Encryption

---

## 📱 Mobile Responsive

- Mobile-first design approach
- Works perfectly on all devices
- Touch-optimized controls
- Fast loading times
- Optimized images

---

## 🧪 Testing

### Manual Testing Checklist
- [ ] User Registration
- [ ] User Login
- [ ] Product Search & Filter
- [ ] Add to Cart
- [ ] Checkout Process
- [ ] Payment (use Razorpay test keys)
- [ ] Order Tracking
- [ ] Admin Product Upload
- [ ] Admin Order Management

---

## 🚀 Deployment

### Deployment Options

1. **Heroku** (Backend)
   ```bash
   # Configure Procfile and environment variables
   git push heroku main
   ```

2. **Vercel** (Frontend)
   ```bash
   # Deploy through CLI or GitHub
   npm install -g vercel
   vercel
   ```

3. **AWS/DigitalOcean** (Full Stack)
   - Use Docker containers
   - Configure MongoDB Atlas
   - Set up CI/CD pipeline

---

## 📊 Admin Panel Access

**URL:** `http://localhost:3000/admin`
**Authentication:** Admin Secret Key (from .env)

---

## 📞 Support & Contribution

For issues, feature requests, or contributions:
1. Check existing issues
2. Create detailed bug reports
3. Follow code style guidelines
4. Test before submitting PRs

---

## 📄 License

This project is proprietary for Krishnaveni Looms

---

## 👥 Team

**Developed for:** Krishnaveni Looms
**Last Updated:** May 2026

---

## 🎓 Learning Resources

- React Documentation: https://react.dev
- Express.js Guide: https://expressjs.com
- MongoDB University: https://university.mongodb.com
- Razorpay Docs: https://razorpay.com/docs

---

**Thank you for using Krishnaveni Looms E-Commerce Platform!** 🙏
