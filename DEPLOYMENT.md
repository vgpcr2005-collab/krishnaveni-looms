# Project Deployment Guide - Krishnaveni Looms

Complete guide to deploy your e-commerce website to production.

---

## 🌍 Deployment Architecture

```
Client Browser
     ↓
Frontend (Vercel/Netlify)
     ↓ (API calls)
Backend (Heroku/Railway/AWS)
     ↓
Database (MongoDB Atlas)
```

---

## 📱 Frontend Deployment (Vercel)

### Step 1: Create Vercel Account
1. Go to https://vercel.com
2. Sign up with GitHub
3. Authorize Vercel

### Step 2: Deploy Frontend

**Option A: Using GitHub**
```bash
# Push code to GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/krishnaveni-looms
git push -u origin main

# On Vercel Dashboard:
# 1. Click "New Project"
# 2. Select your GitHub repository
# 3. Configure environment variables
# 4. Click "Deploy"
```

**Option B: Using Vercel CLI**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod

# Add environment variables in dashboard
```

### Step 3: Configure Environment
In Vercel Dashboard → Settings → Environment Variables:

```
REACT_APP_API_URL=https://your-api-domain.com/api
REACT_APP_RAZORPAY_KEY=rzp_live_xxxxx
```

---

## 🔧 Backend Deployment (Heroku)

### Step 1: Create Heroku Account
1. Go to https://www.heroku.com
2. Sign up
3. Download Heroku CLI

### Step 2: Deploy Backend

```bash
# Login to Heroku
heroku login

# Create app
heroku create krishnaveni-looms-api

# Add MongoDB Atlas connection
heroku config:set MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/krishnaveni_looms

# Add other environment variables
heroku config:set JWT_SECRET=your_secure_secret_key
heroku config:set RAZORPAY_KEY_ID=rzp_live_xxxxx
heroku config:set RAZORPAY_KEY_SECRET=xxxxx
heroku config:set ADMIN_SECRET=secure_admin_password

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### Step 3: Create Procfile

Create `backend/Procfile`:
```
web: node server.js
```

---

## 🗄️ Database Setup (MongoDB Atlas)

### Step 1: Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up
3. Create organization

### Step 2: Create Cluster
1. Click "Create Cluster"
2. Choose Free Tier
3. Select region closest to you
4. Click "Create Cluster"

### Step 3: Create Database & User
1. Go to "Database"
2. Click "Create Database"
3. Name: `krishnaveni_looms`
4. Go to "Database Access"
5. Click "Add New Database User"
6. Create username and password
7. Copy connection string

### Step 4: Allow Network Access
1. Go to "Network Access"
2. Click "Add IP Address"
3. Select "Allow Access from Anywhere" (for testing)
4. Or add specific IPs for production

---

## 🚀 Domain Setup (Optional)

### Connect Custom Domain

**Vercel (Frontend):**
1. Dashboard → Project Settings
2. Domains
3. Add your domain
4. Update DNS records at your provider

**Heroku (Backend):**
1. Dashboard → Settings
2. Add Domain
3. Get DNS target
4. Update DNS records at your provider

---

## 📋 Deployment Checklist

Before deploying, verify:

### Backend
- [ ] All environment variables set
- [ ] MongoDB Atlas configured
- [ ] Razorpay live keys added
- [ ] CORS_ORIGIN includes frontend domain
- [ ] JWT_SECRET is secure (32+ chars)
- [ ] Node.js version compatible
- [ ] Procfile exists
- [ ] No hardcoded API keys

### Frontend
- [ ] REACT_APP_API_URL points to production API
- [ ] REACT_APP_RAZORPAY_KEY uses live key
- [ ] Build succeeds: `npm run build`
- [ ] No console errors
- [ ] Responsive design tested
- [ ] All links work

### Database
- [ ] MongoDB Atlas cluster created
- [ ] User credentials set
- [ ] Network access configured
- [ ] Backups enabled
- [ ] Connection string correct

---

## 🔒 Security for Production

### Essential Security Measures

1. **HTTPS Enabled**
   - Both Vercel and Heroku provide HTTPS by default
   - Update all links to use https://

2. **Environment Variables**
   - Never commit .env files
   - Use platform's environment variable management
   - Rotate keys periodically

3. **Database Security**
   - Use strong passwords
   - Enable IP whitelisting
   - Regular backups
   - Monitor access logs

4. **API Security**
   - Update CORS_ORIGIN to only include your domain
   - Implement rate limiting
   - Add request validation
   - Use HTTPS for all requests

5. **Admin Panel**
   - Change default admin secret
   - Implement additional authentication
   - Log all admin actions
   - Monitor for suspicious activity

---

## 🔄 Continuous Deployment

### GitHub Actions (Automatic Deployment)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Heroku
        env:
          HEROKU_API_KEY: ${{ secrets.HEROKU_API_KEY }}
        run: |
          git push https://heroku:$HEROKU_API_KEY@git.heroku.com/krishnaveni-looms-api.git main

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
        run: |
          npm install -g vercel
          vercel --prod --token $VERCEL_TOKEN
```

---

## 📊 Monitoring Production

### Track Performance
1. **Vercel Analytics** - Frontend performance
2. **Heroku Logs** - Backend errors
3. **MongoDB Atlas Charts** - Database metrics
4. **Status Pages** - Uptime monitoring

### Set Up Alerts
```bash
# Add monitoring tools:
# - Sentry (error tracking)
# - New Relic (performance)
# - Datadog (infrastructure)
```

---

## 🆘 Production Troubleshooting

### Backend Not Connecting
```
Check:
1. MONGODB_URI in Heroku config
2. Database user credentials
3. IP whitelist in MongoDB Atlas
4. Heroku logs: heroku logs --tail
```

### CORS Errors in Production
```
Check:
1. CORS_ORIGIN includes frontend domain
2. Using correct protocol (https://)
3. No trailing slashes
4. Restart backend
```

### Payment Issues
```
Check:
1. Razorpay keys are live keys (not test)
2. Keys match in both backend and frontend
3. Webhook configured in Razorpay
```

### Slow Performance
```
Check:
1. MongoDB Atlas performance metrics
2. Vercel analytics
3. Enable caching
4. Optimize images
5. Check database indexes
```

---

## 📚 Deployment Services Comparison

| Service | Cost | Pros | Cons |
|---------|------|------|------|
| **Vercel** | Free tier | Easy setup, GitHub integration | Limited free usage |
| **Netlify** | Free tier | Excellent frontend, fast CDN | Small free tier |
| **Heroku** | $50+/month | Easy deployment, great support | Pricy for hobby |
| **Railway** | $5+/month | Affordable, modern | Less documentation |
| **AWS** | Variable | Scalable, reliable | Complex setup |
| **DigitalOcean** | $5+/month | Simple, affordable | Requires more setup |

---

## 🎯 Scaling for Growth

### High Traffic Handling
1. Enable MongoDB Atlas autoscaling
2. Add CDN for static assets
3. Implement caching strategies
4. Use load balancing
5. Split backend into microservices

### Database Optimization
```javascript
// Add indexes in production
db.products.createIndex({ category: 1, price: 1 });
db.orders.createIndex({ userId: 1, createdAt: -1 });
```

---

## 📞 Support & Resources

- **Vercel Docs**: https://vercel.com/docs
- **Heroku Documentation**: https://devcenter.heroku.com/
- **MongoDB Atlas**: https://docs.atlas.mongodb.com/
- **GitHub Actions**: https://docs.github.com/en/actions

---

**Deployment Complete! 🎉**

Your website is now live and accessible to customers worldwide!

---

Last Updated: May 2026
