# Database Schema - Krishnaveni Looms

MongoDB collections schema documentation.

---

## Collections Overview

```
├── users
├── products
├── orders
├── reviews
└── carts (optional - session-based)
```

---

## Users Collection

```javascript
{
  _id: ObjectId,
  
  // Authentication
  email: String (unique, required),
  phone: String (unique, required),
  password: String (hashed, required),
  
  // Profile
  firstName: String,
  lastName: String,
  
  // Addresses
  addresses: [
    {
      street: String,
      city: String,
      state: String,
      pincode: String,
      country: String,
      isDefault: Boolean
    }
  ],
  
  // Wishlist
  wishlist: [ObjectId], // References to Product IDs
  
  // Metadata
  createdAt: Date (default: now),
  updatedAt: Date (default: now)
}
```

**Indexes:**
```javascript
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ phone: 1 }, { unique: true });
```

---

## Products Collection

```javascript
{
  _id: ObjectId,
  
  // Basic Info
  code: String (unique, required),
  name: String (required),
  description: String,
  longDescription: String,
  
  // Pricing
  price: Number (required),
  discountPrice: Number,
  discount: Number, // percentage
  
  // Classification
  category: String, // Silk|Cotton|Pattu|Fancy|Bridal|Daily Wear|Festival
  fabric: String,   // Pure Silk, Cotton, Silk Cotton, etc.
  color: [String],  // Array of colors
  design: String,   // Floral, Geometric, etc.
  
  // Specifications
  size: {
    fall: String,    // "0.5 m"
    pico: String,    // "0.2 m"
    blouse: String   // "0.8 m"
  },
  
  // Blouse Details
  blousePiece: {
    included: Boolean,
    material: String,
    color: String
  },
  
  // Images
  images: [String],        // Array of image URLs
  mainImage: String,       // Primary display image
  
  // Inventory
  stock: Number (default: 0),
  availability: String,    // In Stock|Out of Stock|Pre-Order
  
  // Reviews & Ratings
  rating: Number (min: 0, max: 5, default: 0),
  reviewCount: Number (default: 0),
  
  // Additional Info
  deliveryInfo: String,
  whatsappNumber: String,
  
  // Status
  isActive: Boolean (default: true),
  
  // Metadata
  createdAt: Date (default: now),
  updatedAt: Date (default: now)
}
```

**Indexes:**
```javascript
db.products.createIndex({ code: 1 }, { unique: true });
db.products.createIndex({ category: 1 });
db.products.createIndex({ fabric: 1 });
db.products.createIndex({ color: 1 });
db.products.createIndex({ createdAt: -1 });
db.products.createIndex({ name: "text", description: "text" });
```

---

## Orders Collection

```javascript
{
  _id: ObjectId,
  
  // Order Identification
  orderId: String (unique, required),       // order_xxxxx
  userId: ObjectId (required),              // reference to User
  
  // Order Items
  items: [
    {
      productId: ObjectId,                  // reference to Product
      quantity: Number (required),
      price: Number (required),
      discount: Number
    }
  ],
  
  // Payment & Pricing
  totalPrice: Number,
  shippingCharges: Number (default: 0),
  discount: Number,
  couponCode: String,
  finalPrice: Number,
  
  // Delivery
  deliveryAddress: {
    street: String,
    city: String,
    state: String,
    pincode: String,
    country: String
  },
  
  // Payment Information
  paymentMethod: String,    // credit_card|debit_card|upi|netbanking|wallet|cod
  paymentStatus: String,    // pending|completed|failed
  
  // Razorpay Integration
  razorpayOrderId: String,
  razorpayPaymentId: String,
  razorpaySignature: String,
  
  // Order Status
  orderStatus: String,      // pending|confirmed|shipped|delivered|cancelled
  trackingNumber: String,
  
  // Timeline
  createdAt: Date (default: now),
  updatedAt: Date (default: now)
}
```

**Indexes:**
```javascript
db.orders.createIndex({ userId: 1 });
db.orders.createIndex({ orderId: 1 }, { unique: true });
db.orders.createIndex({ orderStatus: 1 });
db.orders.createIndex({ paymentStatus: 1 });
db.orders.createIndex({ createdAt: -1 });
```

---

## Reviews Collection

```javascript
{
  _id: ObjectId,
  
  // References
  productId: ObjectId (required),  // reference to Product
  userId: ObjectId (required),     // reference to User
  
  // Review Content
  rating: Number (required, min: 1, max: 5),
  title: String,
  comment: String,
  images: [String],               // review images (optional)
  
  // Verification
  isVerified: Boolean (default: false),  // Purchase verification
  
  // Engagement
  helpful: Number (default: 0),    // helpful votes count
  
  // Metadata
  createdAt: Date (default: now)
}
```

**Indexes:**
```javascript
db.reviews.createIndex({ productId: 1 });
db.reviews.createIndex({ userId: 1 });
db.reviews.createIndex({ rating: 1 });
```

---

## Carts Collection (Optional - Session-based)

```javascript
{
  _id: ObjectId,
  
  // Reference
  userId: ObjectId (required, unique),
  
  // Items
  items: [
    {
      productId: ObjectId,
      quantity: Number
    }
  ],
  
  // Metadata
  createdAt: Date,
  expiresAt: Date (TTL index - 30 days)
}
```

**Note:** Currently implemented in-memory in backend.js. For production, use database or Redis.

---

## Database Setup

### Create Collections with Validation

```javascript
// MongoDB Shell Commands

// Users Collection with Validation
db.createCollection("users", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["email", "phone", "password"],
      properties: {
        email: { bsonType: "string", pattern: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$" },
        phone: { bsonType: "string", pattern: "^[0-9]{10}$" },
        password: { bsonType: "string" }
      }
    }
  }
});

// Products Collection with Validation
db.createCollection("products", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["code", "name", "price", "category"],
      properties: {
        code: { bsonType: "string" },
        name: { bsonType: "string" },
        price: { bsonType: "number", minimum: 0 },
        category: { 
          enum: ["Silk", "Cotton", "Pattu", "Fancy", "Bridal", "Daily Wear", "Festival"]
        },
        stock: { bsonType: "number", minimum: 0 }
      }
    }
  }
});

// Orders Collection
db.createCollection("orders");

// Reviews Collection
db.createCollection("reviews");
```

### Create Indexes

```javascript
// Users Indexes
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ phone: 1 }, { unique: true });

// Products Indexes
db.products.createIndex({ code: 1 }, { unique: true });
db.products.createIndex({ category: 1 });
db.products.createIndex({ fabric: 1 });
db.products.createIndex({ createdAt: -1 });
db.products.createIndex({ name: "text", description: "text" });

// Orders Indexes
db.orders.createIndex({ userId: 1 });
db.orders.createIndex({ orderId: 1 }, { unique: true });
db.orders.createIndex({ createdAt: -1 });

// Reviews Indexes
db.reviews.createIndex({ productId: 1 });
db.reviews.createIndex({ userId: 1 });
```

---

## Sample Documents

### Sample User

```javascript
{
  "_id": ObjectId("650710abcdef123456789012"),
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "$2a$10$xxx...", // bcrypt hash
  "firstName": "John",
  "lastName": "Doe",
  "addresses": [
    {
      "street": "123 Main Street",
      "city": "Bangalore",
      "state": "Karnataka",
      "pincode": "560001",
      "country": "India",
      "isDefault": true
    }
  ],
  "wishlist": [
    ObjectId("650710abcdef987654321098")
  ],
  "createdAt": ISODate("2023-09-15T10:30:00Z"),
  "updatedAt": ISODate("2023-09-15T10:30:00Z")
}
```

### Sample Product

```javascript
{
  "_id": ObjectId("650710abcdef987654321098"),
  "code": "KL-001",
  "name": "Elegant Red Silk Saree",
  "description": "Premium handwoven silk saree",
  "longDescription": "Beautiful red silk saree with gold...",
  "price": 5000,
  "discountPrice": 4500,
  "discount": 10,
  "category": "Silk",
  "fabric": "Pure Silk",
  "color": ["Red", "Gold"],
  "design": "Floral",
  "size": {
    "fall": "0.5 m",
    "pico": "0.2 m",
    "blouse": "0.8 m"
  },
  "blousePiece": {
    "included": true,
    "material": "Silk",
    "color": "Gold"
  },
  "images": ["url1", "url2"],
  "mainImage": "url1",
  "stock": 10,
  "availability": "In Stock",
  "rating": 4.5,
  "reviewCount": 12,
  "deliveryInfo": "Free delivery",
  "whatsappNumber": "919876543210",
  "isActive": true,
  "createdAt": ISODate("2023-09-15T10:30:00Z"),
  "updatedAt": ISODate("2023-09-15T10:30:00Z")
}
```

### Sample Order

```javascript
{
  "_id": ObjectId("650710abcdef111111111111"),
  "orderId": "order_Hs6sWzCr4yVKF3",
  "userId": ObjectId("650710abcdef123456789012"),
  "items": [
    {
      "productId": ObjectId("650710abcdef987654321098"),
      "quantity": 2,
      "price": 4500,
      "discount": 0
    }
  ],
  "totalPrice": 9000,
  "shippingCharges": 0,
  "discount": 0,
  "finalPrice": 9000,
  "deliveryAddress": {
    "street": "123 Main Street",
    "city": "Bangalore",
    "state": "Karnataka",
    "pincode": "560001",
    "country": "India"
  },
  "paymentMethod": "credit_card",
  "paymentStatus": "completed",
  "orderStatus": "confirmed",
  "razorpayOrderId": "order_Hs6sWzCr4yVKF3",
  "razorpayPaymentId": "pay_Hs6sWzCr4yVKF3",
  "trackingNumber": "TRK123456",
  "createdAt": ISODate("2023-09-15T10:30:00Z"),
  "updatedAt": ISODate("2023-09-15T10:30:05Z")
}
```

---

## Database Maintenance

### Backup Database

```bash
# MongoDB Shell
mongodump --db krishnaveni_looms --out ./backup

# MongoDB Atlas - Use automatic backup feature
```

### Restore Database

```bash
# From backup
mongorestore --db krishnaveni_looms ./backup/krishnaveni_looms
```

### Data Cleanup

```javascript
// Delete expired carts (30+ days)
db.carts.deleteMany({
  expiresAt: { $lt: new Date() }
});

// Archive old orders (60+ days inactive)
db.orders.updateMany(
  { 
    "orderStatus": "delivered",
    "updatedAt": { $lt: new Date(Date.now() - 60*24*60*60*1000) }
  },
  { $set: { archived: true } }
);
```

---

## Performance Optimization

### Add Compound Indexes

```javascript
// For common queries
db.products.createIndex({ category: 1, price: 1 });
db.products.createIndex({ fabric: 1, createdAt: -1 });
db.orders.createIndex({ userId: 1, createdAt: -1 });
```

### Enable TTL Indexes

```javascript
// For session management
db.sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
```

---

**Database Schema Last Updated:** May 2026
