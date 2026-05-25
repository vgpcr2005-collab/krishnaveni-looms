# Quick Start Guide - Krishnaveni Looms

Get up and running in 5 minutes!

## ⚡ Quick Start (5 mins)

### 1. Prerequisites
- Node.js installed ([Download](https://nodejs.org/))
- MongoDB installed or MongoDB Atlas account ([Link](https://www.mongodb.com/cloud/atlas))

### 2. Setup Backend (2 mins)

```bash
cd krishnaveni-looms/backend

# Install dependencies
npm install

# Create .env file and add:
cat > .env << EOF
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/krishnaveni_looms
JWT_SECRET=your_super_secret_key_at_least_32_characters_long
ADMIN_SECRET=change_this_secure_password
RAZORPAY_KEY_ID=rzp_test_xxxxx
RAZORPAY_KEY_SECRET=xxxxx
CORS_ORIGIN=http://localhost:3000
EOF

# Start server
npm run dev
```

Backend runs at: **http://localhost:5000**

### 3. Setup Frontend (2 mins)

```bash
cd krishnaveni-looms/frontend

# Install dependencies
npm install

# Create .env file
echo 'REACT_APP_API_URL=http://localhost:5000/api' > .env

# Start app
npm start
```

Frontend runs at: **http://localhost:3000**

### 4. Start MongoDB (1 min)

```bash
# Windows
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

---

## ✅ Test Everything

1. **Homepage**: http://localhost:3000
2. **Register**: http://localhost:3000/register
3. **Browse Products**: http://localhost:3000/products
4. **Admin Panel**: http://localhost:3000/admin

---

## 🔑 Default Admin Secret

```
ADMIN_SECRET=secure_admin_password
```

**Note:** Change this in production! 🔐

---

## 📝 Useful Commands

### Backend
```bash
npm run dev    # Development with auto-reload
npm start      # Production mode
npm install    # Install dependencies
```

### Frontend
```bash
npm start      # Start dev server
npm build      # Build for production
npm test       # Run tests
```

### MongoDB
```bash
# Check status
mongo --version

# Access MongoDB shell
mongo

# Backup database
mongodump --db krishnaveni_looms --out ./backup
```

---

## 🆘 Troubleshooting

**Can't connect to MongoDB?**
```bash
# Check if running
tasklist | findstr mongod  # Windows
ps aux | grep mongod       # macOS/Linux

# Start it
net start MongoDB          # Windows
brew services start mongodb-community  # macOS
sudo systemctl start mongod # Linux
```

**Port 5000 or 3000 already in use?**
```bash
# Kill process on port
lsof -i :5000              # Find PID
kill -9 <PID>              # Kill process
```

**Dependencies issue?**
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 🚀 Next Steps

1. **Add Products**: Go to Admin Panel → Add Saree Details
2. **Configure Razorpay**: Get test keys from https://dashboard.razorpay.com/
3. **Test Payment**: Use Razorpay test card: 4111 1111 1111 1111
4. **Customize**: Update colors and branding in CSS files
5. **Deploy**: Use Vercel (frontend) + Heroku/Railway (backend)

---

## 📚 Documentation

- **Setup Guide**: [SETUP.md](./SETUP.md)
- **API Docs**: [API_DOCS.md](./API_DOCS.md)
- **Database**: [DATABASE.md](./DATABASE.md)
- **README**: [README.md](./README.md)

---

**Happy Coding! 🎉**

Questions? Check the full documentation files.
