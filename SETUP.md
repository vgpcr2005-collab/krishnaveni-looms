# Krishnaveni Looms - Setup & Installation Guide

Complete step-by-step guide to set up and run the Krishnaveni Looms e-commerce website.

---

## 📋 Prerequisites

Before starting, ensure you have:

1. **Node.js** (v14 or higher)
   - Download: https://nodejs.org/
   - Verify: `node --version` and `npm --version`

2. **MongoDB** (v4.4 or higher)
   - Download: https://www.mongodb.com/try/download/community
   - Or use MongoDB Atlas (Cloud): https://www.mongodb.com/cloud/atlas

3. **Git**
   - Download: https://git-scm.com/

4. **Code Editor** (VS Code recommended)
   - Download: https://code.visualstudio.com/

5. **Razorpay Account** (for payment integration)
   - Sign up: https://razorpay.com/

---

## 🔧 Step 1: Database Setup

### Option A: Local MongoDB Installation

**Windows:**
```bash
# Download and run MongoDB Community Edition installer
# During installation, select "Install as Windows Service"
# Verify installation
mongod --version
# Start MongoDB
net start MongoDB
```

**macOS:**
```bash
# Using Homebrew
brew tap mongodb/brew
brew install mongodb-community
# Start MongoDB
brew services start mongodb-community
# Verify
mongod --version
```

**Linux (Ubuntu):**
```bash
# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-5.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/5.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-5.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
# Start MongoDB
sudo systemctl start mongod
```

### Option B: MongoDB Atlas (Cloud - Recommended for Production)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Add to backend `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/krishnaveni_looms
   ```

---

## 🎯 Step 2: Backend Setup

### Step 2.1: Navigate to Backend Directory
```bash
cd krishnaveni-looms/backend
```

### Step 2.2: Install Dependencies
```bash
npm install
```

### Step 2.3: Create Environment File
```bash
# Copy example file
cp .env.example .env

# Edit .env with your settings
# Use your favorite editor (nano, vim, VS Code, etc.)
```

### Step 2.4: Configure .env File

Open `backend/.env` and update:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/krishnaveni_looms
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/krishnaveni_looms

# JWT Secret - Change this to something secure!
JWT_SECRET=your_super_secret_key_at_least_32_characters_long
JWT_EXPIRE=7d

# Admin Panel - Change this!
ADMIN_SECRET=your_secure_admin_password_change_this

# Email Configuration (Optional - for notifications)
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM=noreply@krishnavenlooms.com

# Razorpay Payment Gateway
# Get from: https://dashboard.razorpay.com/
RAZORPAY_KEY_ID=rzp_test_xxxxx
RAZORPAY_KEY_SECRET=xxxxx

# CORS
CORS_ORIGIN=http://localhost:3000,http://localhost:3001
```

### Step 2.5: Start Backend Server
```bash
# Development mode with auto-reload
npm run dev

# Or production mode
npm start

# You should see:
# ✓ Server running on port 5000
# ✓ MongoDB connected
```

**Backend is now running at:** http://localhost:5000

---

## 🎨 Step 3: Frontend Setup

### Step 3.1: Open New Terminal & Navigate to Frontend
```bash
cd krishnaveni-looms/frontend
```

### Step 3.2: Install Dependencies
```bash
npm install
```

### Step 3.3: Create .env File
```bash
echo REACT_APP_API_URL=http://localhost:5000/api > .env
echo REACT_APP_RAZORPAY_KEY=rzp_test_xxxxx >> .env
```

Or create manually on Windows:
```bash
# Create .env file with:
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_RAZORPAY_KEY=rzp_test_xxxxx
```

### Step 3.4: Start Frontend Server
```bash
npm start

# Browser should open automatically at http://localhost:3000
```

**Frontend is now running at:** http://localhost:3000

---

## 💳 Step 4: Razorpay Setup

### Get API Keys:

1. Go to https://dashboard.razorpay.com/
2. Sign in to your account
3. Navigate to **Settings → API Keys**
4. Copy **Key ID** and **Key Secret**
5. Add to backend `.env`:

```env
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
```

### Test Keys (Development):
Use Razorpay's test mode with these test credentials:
- Test Card: 4111 1111 1111 1111
- Expiry: Any future date
- CVV: Any 3 digits

---

## 🏭 Step 5: Create Admin Account

Since there's no signup for admin, use the admin secret:

1. Admin Secret is in `.env` (default: `secure_admin_password`)
2. Access admin panel at: http://localhost:3000/admin
3. Enter the admin secret
4. Click Login

---

## 📊 Step 6: Add Sample Products

### Using Admin Panel:

1. Go to http://localhost:3000/admin
2. Login with Admin Secret
3. Fill in product details:
   - Product Code: `KL-001`
   - Saree Name: `Elegant Silk Saree`
   - Price: `₹5000`
   - Category: `Silk`
   - Fabric: `Pure Silk`
   - Color: `Red`
   - Stock: `10`
4. Click "Add Product"

### Using API Directly (cURL):

```bash
curl -X POST http://localhost:5000/api/admin/products/add \
  -H "Content-Type: application/json" \
  -H "x-admin-secret: secure_admin_password" \
  -d '{
    "code": "KL-001",
    "name": "Elegant Silk Saree",
    "description": "Premium silk saree",
    "price": 5000,
    "category": "Silk",
    "fabric": "Pure Silk",
    "color": ["Red"],
    "stock": 10,
    "mainImage": "https://via.placeholder.com/400x500",
    "images": ["https://via.placeholder.com/400x500"],
    "deliveryInfo": "Delivery in 3-5 business days"
  }'
```

---

## ✅ Step 7: Testing the Application

### Test User Registration:
1. Go to http://localhost:3000/register
2. Fill in details:
   - First Name: John
   - Last Name: Doe
   - Email: john@example.com
   - Phone: 9876543210
   - Password: Password123
3. Click Register

### Test Product Browsing:
1. Click "Collections" or go to http://localhost:3000/products
2. View products
3. Use filters to search

### Test Cart:
1. Click on any saree
2. Click "Add to Cart"
3. Go to Cart (🛒 icon)
4. Verify items appear

### Test Checkout:
1. In cart, click "Proceed to Checkout"
2. Enter delivery address
3. Select payment method
4. Complete payment with test card

### Test Admin:
1. Go to http://localhost:3000/admin
2. Login with admin secret
3. Add new products
4. Test product management

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:**
- Start MongoDB service: `net start MongoDB` (Windows)
- Or check if running: `brew services list` (macOS)
- Check port not blocked: `netstat -an | grep 27017`

### Backend Port Already in Use
```
Error: listen EADDRINUSE :::5000
```
**Solution:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### CORS Error
```
Access to XMLHttpRequest from origin blocked by CORS
```
**Solution:**
- Check `CORS_ORIGIN` in backend `.env`
- Ensure frontend URL is included
- Restart backend server

### Razorpay Payment Error
```
Payment widget not loading
```
**Solution:**
- Check if Razorpay test key is correct
- Verify key is in `.env` and frontend restarted
- Check browser console for errors

### React Build Error
```
npm ERR! missing script: "start"
```
**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
npm start
```

---

## 📦 Project Structure After Setup

```
krishnaveni-looms/
├── backend/
│   ├── node_modules/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env (YOUR CONFIG)
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── node_modules/
│   ├── public/
│   ├── src/
│   ├── .env (YOUR CONFIG)
│   └── package.json
│
└── README.md
```

---

## 🚀 Running Everything

**Terminal 1 - Backend:**
```bash
cd krishnaveni-looms/backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd krishnaveni-looms/frontend
npm start
```

**Terminal 3 - MongoDB (if local):**
```bash
# Windows
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

---

## 📈 Next Steps

1. **Customize Branding**
   - Update logo and colors in CSS
   - Add your company details to Contact page

2. **Upload Products**
   - Add sarees to admin panel
   - Set up product categories

3. **Configure Payment**
   - Get live Razorpay keys
   - Add in production `.env`

4. **Deploy**
   - Backend: Heroku, Railway, or AWS
   - Frontend: Vercel, Netlify, or AWS
   - Database: MongoDB Atlas

5. **Email Setup** (Optional)
   - Configure email service for notifications
   - Set up order confirmation emails

---

## 📞 Support

For issues:
1. Check MongoDB is running
2. Verify all .env files are configured
3. Check console for error messages
4. Restart both servers
5. Clear browser cache (Ctrl+Shift+Delete)

---

**Setup Complete! 🎉**

Your Krishnaveni Looms website is now ready!
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- Admin Panel: http://localhost:3000/admin

Enjoy! 🛍️
