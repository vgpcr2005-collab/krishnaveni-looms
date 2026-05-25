# Krishnaveni Looms - Environment Configuration Guide

## Backend Environment Variables (.env)

### Server Configuration
```env
# Port to run the server
PORT=5000

# Node environment
NODE_ENV=development  # or production
```

### Database Configuration
```env
# MongoDB Connection String
# Local MongoDB
MONGODB_URI=mongodb://localhost:27017/krishnaveni_looms

# OR MongoDB Atlas (Cloud)
MONGODB_URI=mongodb+srv://username:password@cluster-name.mongodb.net/krishnaveni_looms?retryWrites=true&w=majority
```

### Security & Authentication
```env
# JWT Secret Key (min 32 characters for production)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345

# JWT Token Expiration
JWT_EXPIRE=7d

# Admin Panel Secret Key
ADMIN_SECRET=secure_admin_password_change_this
```

### Email Configuration (Optional)
```env
# Email service provider
EMAIL_SERVICE=gmail

# Gmail account
EMAIL_USER=your-email@gmail.com

# Gmail App Password (not regular password)
# Get from: https://myaccount.google.com/apppasswords
EMAIL_PASS=your-app-password

# From email address
EMAIL_FROM=noreply@krishnavenlooms.com
```

### Payment Gateway - Razorpay
```env
# Get from: https://dashboard.razorpay.com/settings/api-keys

# Razorpay Key ID
RAZORPAY_KEY_ID=rzp_test_xxxxx

# Razorpay Key Secret
RAZORPAY_KEY_SECRET=xxxxx
```

### File Upload Configuration
```env
# Upload directory path
UPLOAD_DIR=uploads

# Maximum file size (in bytes)
# 5242880 = 5MB
MAX_FILE_SIZE=5242880
```

### CORS Configuration
```env
# Allowed origins (comma-separated)
CORS_ORIGIN=http://localhost:3000,http://localhost:3001,https://yourdomain.com
```

---

## Frontend Environment Variables (.env)

### API Configuration
```env
# Backend API URL
REACT_APP_API_URL=http://localhost:5000/api

# For production
# REACT_APP_API_URL=https://api.yourdomain.com/api
```

### Payment Gateway
```env
# Razorpay public key (from test/live modes)
REACT_APP_RAZORPAY_KEY=rzp_test_xxxxx
```

---

## Configuration by Environment

### Development
```env
# Backend .env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/krishnaveni_looms
JWT_SECRET=dev_secret_key_12345

# Frontend .env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_RAZORPAY_KEY=rzp_test_xxxxx
```

### Production
```env
# Backend .env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://prod_user:prod_password@cluster.mongodb.net/krishnaveni_looms
JWT_SECRET=production_secret_key_minimum_32_characters_long_change_me
JWT_EXPIRE=7d
ADMIN_SECRET=very_secure_admin_password_change_this

RAZORPAY_KEY_ID=rzp_live_xxxxx
RAZORPAY_KEY_SECRET=xxxxx

CORS_ORIGIN=https://yourdomain.com,https://www.yourdomain.com

# Frontend .env
REACT_APP_API_URL=https://api.yourdomain.com/api
REACT_APP_RAZORPAY_KEY=rzp_live_xxxxx
```

---

## How to Get Configuration Values

### MongoDB URI
**Local:**
```
mongodb://localhost:27017/krishnaveni_looms
```

**MongoDB Atlas Cloud:**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create cluster
3. Click "Connect"
4. Choose "Connect your application"
5. Copy connection string
6. Replace `<password>` with your password
7. Replace `krishnaveni_looms` as database name

### Razorpay Keys
1. Visit https://dashboard.razorpay.com/
2. Go to Settings → API Keys
3. Copy **Key ID** and **Key Secret**
4. Use test keys for development, live keys for production

### Gmail App Password
1. Enable 2FA on your Gmail account
2. Go to https://myaccount.google.com/apppasswords
3. Select Mail and Windows Computer (or your device)
4. Copy the generated 16-character password
5. Use in EMAIL_PASS

### JWT Secret
Generate a secure random string:

```bash
# Linux/macOS
openssl rand -base64 32

# Windows PowerShell
[System.Convert]::ToBase64String((1..32|ForEach-Object{[byte](Get-Random -Max 256)})|Choose-Object -ExpandProperty PsObject)

# Or use online generator:
# https://www.lastpass.com/password-generator
```

---

## Security Best Practices

⚠️ **IMPORTANT:**

1. **Never commit .env files** - Add to .gitignore
2. **Use strong secrets** - Min 32 characters for JWT_SECRET
3. **Change admin password** - Not "secure_admin_password"
4. **Use test keys first** - Don't use live Razorpay keys in development
5. **Rotate secrets regularly** - Change JWT_SECRET periodically
6. **Use environment variables** - Don't hardcode values
7. **Enable HTTPS** - In production always use HTTPS
8. **Monitor logs** - Check for suspicious activity

---

## Environment File Examples

### `.env.example` - For sharing without secrets

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/krishnaveni_looms
JWT_SECRET=change_me_in_production
JWT_EXPIRE=7d
ADMIN_SECRET=change_me_in_production
RAZORPAY_KEY_ID=your_test_key_id
RAZORPAY_KEY_SECRET=your_test_key_secret
CORS_ORIGIN=http://localhost:3000
```

### Setup from example

```bash
cp .env.example .env
# Then edit .env with your actual values
nano .env
```

---

## Troubleshooting Configuration

**Connection refused errors?**
- Check MongoDB is running
- Verify MONGODB_URI is correct
- Check port 27017 is not blocked

**CORS errors?**
- Add frontend URL to CORS_ORIGIN
- Restart backend after changing
- Format: `http://localhost:3000,https://domain.com`

**Payment not working?**
- Verify Razorpay keys are correct
- Check test vs live mode
- Ensure key is included in frontend .env

**Email not sending?**
- Enable "Less secure apps" in Gmail (if not using App Password)
- Use App Password from https://myaccount.google.com/apppasswords
- Check EMAIL_USER and EMAIL_PASS are correct

---

**Last Updated:** May 2026
