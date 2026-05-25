# API Documentation - Krishnaveni Looms

Complete API reference for Krishnaveni Looms e-commerce platform.

---

## 🔗 Base URL

**Development:** `http://localhost:5000/api`

**Production:** `https://your-domain.com/api`

---

## 📌 Common Headers

```
Content-Type: application/json
Authorization: Bearer <JWT_TOKEN>
x-admin-secret: <ADMIN_SECRET> (for admin endpoints)
```

---

## 👤 Authentication Routes

### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "phone": "9876543210",
  "password": "Password123",
  "firstName": "John",
  "lastName": "Doe"
}

Response: 201 Created
{
  "message": "User registered successfully",
  "token": "eyJhbGc...",
  "user": {
    "id": "6507...",
    "email": "user@example.com",
    "phone": "9876543210",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

### Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "Password123"
}

Response: 200 OK
{
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": {
    "id": "6507...",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

### Get Current User
```http
GET /auth/me
Authorization: Bearer <TOKEN>

Response: 200 OK
{
  "_id": "6507...",
  "email": "user@example.com",
  "phone": "9876543210",
  "firstName": "John",
  "lastName": "Doe",
  "addresses": [...],
  "wishlist": [...]
}
```

### Update Profile
```http
PUT /auth/update-profile
Authorization: Bearer <TOKEN>
Content-Type: application/json

{
  "firstName": "Jane",
  "lastName": "Smith",
  "addresses": [{
    "street": "123 Main St",
    "city": "Bangalore",
    "state": "Karnataka",
    "pincode": "560001",
    "country": "India",
    "isDefault": true
  }]
}

Response: 200 OK
{
  "message": "Profile updated",
  "user": {...}
}
```

---

## 📦 Product Routes

### Get All Products
```http
GET /products?category=Silk&minPrice=1000&maxPrice=10000&search=red&page=1&limit=12
Authorization: Bearer <TOKEN>

Query Parameters:
- category: Silk|Cotton|Pattu|Fancy|Bridal|Daily Wear|Festival
- minPrice: number
- maxPrice: number
- color: string
- fabric: string
- search: string
- sort: -createdAt|price (default: -createdAt)
- page: number (default: 1)
- limit: number (default: 12)

Response: 200 OK
{
  "products": [{
    "_id": "6507...",
    "code": "KL-001",
    "name": "Elegant Silk Saree",
    "price": 5000,
    "discountPrice": 4500,
    "discount": 10,
    "category": "Silk",
    "fabric": "Pure Silk",
    "color": ["Red", "Gold"],
    "rating": 4.5,
    "reviewCount": 12,
    "stock": 5,
    "mainImage": "url",
    "images": ["url1", "url2"]
  }],
  "pagination": {
    "total": 45,
    "pages": 4,
    "currentPage": 1
  }
}
```

### Get Product by ID
```http
GET /products/650710abc123
Authorization: Bearer <TOKEN>

Response: 200 OK
{
  "_id": "650710abc123",
  "code": "KL-001",
  "name": "Elegant Silk Saree",
  "description": "Premium handwoven silk...",
  "longDescription": "...",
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
  "images": ["url1", "url2", "url3"],
  "mainImage": "url1",
  "stock": 5,
  "rating": 4.5,
  "reviewCount": 12,
  "deliveryInfo": "Free delivery on orders above ₹5000",
  "whatsappNumber": "919876543210"
}
```

### Get Latest Arrivals
```http
GET /products/arrivals/latest

Response: 200 OK
{
  "products": [...]  // 8 latest products
}
```

### Get Best Sellers
```http
GET /products/bestsellers/top

Response: 200 OK
{
  "products": [...]  // 8 best-selling products
}
```

---

## 🛒 Cart Routes

### Add to Cart
```http
POST /cart/add
Authorization: Bearer <TOKEN>
Content-Type: application/json

{
  "productId": "650710abc123",
  "quantity": 2
}

Response: 200 OK
{
  "message": "Item added to cart",
  "cart": [
    {
      "productId": "650710abc123",
      "quantity": 2
    }
  ]
}
```

### Get Cart
```http
GET /cart
Authorization: Bearer <TOKEN>

Response: 200 OK
{
  "cart": [
    {
      "productId": "650710abc123",
      "quantity": 2
    }
  ]
}
```

### Remove from Cart
```http
DELETE /cart/remove/650710abc123
Authorization: Bearer <TOKEN>

Response: 200 OK
{
  "message": "Item removed from cart",
  "cart": [...]
}
```

### Clear Cart
```http
DELETE /cart/clear
Authorization: Bearer <TOKEN>

Response: 200 OK
{
  "message": "Cart cleared"
}
```

---

## 💳 Payment Routes

### Create Razorpay Order
```http
POST /payment/create-order
Authorization: Bearer <TOKEN>
Content-Type: application/json

{
  "items": [
    {
      "productId": "650710abc123",
      "quantity": 2,
      "price": 4500
    }
  ],
  "totalPrice": 9000,
  "deliveryAddress": {
    "street": "123 Main St",
    "city": "Bangalore",
    "state": "Karnataka",
    "pincode": "560001",
    "country": "India"
  }
}

Response: 200 OK
{
  "key": "rzp_test_xxxxx",
  "order": {
    "id": "order_Hs6sWzCr4yVKF3",
    "entity": "order",
    "amount": 900000,  // in paise
    "amount_paid": 0,
    "amount_due": 900000,
    "currency": "INR",
    "receipt": "order_1234567890",
    "status": "created"
  }
}
```

### Verify Payment
```http
POST /payment/verify
Authorization: Bearer <TOKEN>
Content-Type: application/json

{
  "razorpay_order_id": "order_Hs6sWzCr4yVKF3",
  "razorpay_payment_id": "pay_Hs6sWzCr4yVKF3",
  "razorpay_signature": "9ef4dffbfd84f1318f6739a3ce..."
}

Response: 200 OK
{
  "message": "Payment verified",
  "order": {
    "_id": "6507...",
    "orderId": "order_Hs6sWzCr4yVKF3",
    "paymentStatus": "completed",
    "orderStatus": "confirmed",
    "items": [...]
  }
}
```

---

## 📋 Order Routes

### Get My Orders
```http
GET /orders/my-orders
Authorization: Bearer <TOKEN>

Response: 200 OK
{
  "orders": [
    {
      "_id": "6507...",
      "orderId": "order_xxxxx",
      "userId": "6507...",
      "items": [{
        "productId": "650710abc123",
        "quantity": 2,
        "price": 4500
      }],
      "totalPrice": 9000,
      "finalPrice": 9000,
      "deliveryAddress": {...},
      "paymentMethod": "credit_card",
      "paymentStatus": "completed",
      "orderStatus": "confirmed",
      "trackingNumber": "TRK123456",
      "createdAt": "2023-09-15T10:30:00Z"
    }
  ]
}
```

### Get Order by ID
```http
GET /orders/6507abc123
Authorization: Bearer <TOKEN>

Response: 200 OK
{
  "_id": "6507abc123",
  "orderId": "order_xxxxx",
  "items": [
    {
      "productId": {
        "_id": "650710abc123",
        "name": "Elegant Silk Saree",
        "mainImage": "url"
      },
      "quantity": 2,
      "price": 4500
    }
  ],
  "totalPrice": 9000,
  "deliveryAddress": {...},
  "paymentStatus": "completed",
  "orderStatus": "confirmed",
  "trackingNumber": "TRK123456"
}
```

### Cancel Order
```http
POST /orders/6507abc123/cancel
Authorization: Bearer <TOKEN>

Response: 200 OK
{
  "message": "Order cancelled",
  "order": {
    "_id": "6507abc123",
    "orderStatus": "cancelled"
  }
}
```

---

## ⭐ Review Routes

### Add Review
```http
POST /reviews/add
Authorization: Bearer <TOKEN>
Content-Type: application/json

{
  "productId": "650710abc123",
  "rating": 4,
  "title": "Great Quality",
  "comment": "Beautiful saree, excellent quality and fast delivery!"
}

Response: 201 Created
{
  "message": "Review added",
  "review": {
    "_id": "6507...",
    "productId": "650710abc123",
    "userId": "6507...",
    "rating": 4,
    "title": "Great Quality",
    "comment": "Beautiful saree...",
    "createdAt": "2023-09-15T10:30:00Z"
  }
}
```

### Get Product Reviews
```http
GET /reviews/product/650710abc123

Response: 200 OK
{
  "reviews": [
    {
      "_id": "6507...",
      "rating": 4,
      "title": "Great Quality",
      "comment": "Beautiful saree...",
      "userId": {
        "firstName": "John",
        "lastName": "Doe"
      },
      "createdAt": "2023-09-15T10:30:00Z"
    }
  ]
}
```

---

## 🛠️ Admin Routes

All admin routes require: `x-admin-secret: <ADMIN_SECRET>`

### Add Product
```http
POST /admin/products/add
x-admin-secret: secure_admin_password
Content-Type: application/json

{
  "code": "KL-001",
  "name": "Elegant Silk Saree",
  "description": "Premium silk...",
  "longDescription": "Detailed description...",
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
  "deliveryInfo": "Free delivery...",
  "whatsappNumber": "919876543210"
}

Response: 201 Created
{
  "message": "Product added successfully",
  "product": {...}
}
```

### Update Product
```http
PUT /admin/products/650710abc123
x-admin-secret: secure_admin_password
Content-Type: application/json

{
  "price": 5500,
  "stock": 8,
  "discount": 15
}

Response: 200 OK
{
  "message": "Product updated",
  "product": {...}
}
```

### Delete Product
```http
DELETE /admin/products/650710abc123
x-admin-secret: secure_admin_password

Response: 200 OK
{
  "message": "Product deleted"
}
```

### Get All Orders
```http
GET /admin/orders
x-admin-secret: secure_admin_password

Response: 200 OK
{
  "orders": [...]
}
```

### Update Order Status
```http
PUT /admin/orders/6507abc123
x-admin-secret: secure_admin_password
Content-Type: application/json

{
  "orderStatus": "shipped",
  "trackingNumber": "TRK123456"
}

Response: 200 OK
{
  "message": "Order updated",
  "order": {...}
}
```

### Get Dashboard Stats
```http
GET /admin/stats
x-admin-secret: secure_admin_password

Response: 200 OK
{
  "totalProducts": 45,
  "totalOrders": 12,
  "totalRevenue": 540000
}
```

---

## ❌ Error Responses

```json
{
  "message": "Error description",
  "error": "Detailed error message"
}
```

### Common Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden (Admin only)
- `404` - Not Found
- `500` - Server Error

---

## 🔐 Authentication

Include JWT token in Authorization header:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 📝 Pagination

Supported in product listing:
```
GET /products?page=2&limit=20

Response includes:
{
  "pagination": {
    "total": 100,
    "pages": 5,
    "currentPage": 2
  }
}
```

---

## 🚀 Rate Limiting

Currently no rate limiting. Recommended for production:
- Implement Redis-based rate limiting
- 100 requests per minute per IP

---

**API Documentation Last Updated:** May 2026
