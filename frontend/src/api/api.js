import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/update-profile', data)
};

export const productsAPI = {
  getAll: (params) => api.get('/products', { params }),
  getById: (id) => api.get(`/products/${id}`),
  getLatest: () => api.get('/products/arrivals/latest'),
  getBestSellers: () => api.get('/products/bestsellers/top')
};

export const cartAPI = {
  add: (data) => api.post('/cart/add', data),
  get: () => api.get('/cart'),
  remove: (productId) => api.delete(`/cart/remove/${productId}`),
  clear: () => api.delete('/cart/clear')
};

export const paymentAPI = {
  createOrder: (data) => api.post('/payment/create-order', data),
  verifyPayment: (data) => api.post('/payment/verify', data)
};

export const ordersAPI = {
  getMyOrders: () => api.get('/orders/my-orders'),
  getById: (orderId) => api.get(`/orders/${orderId}`),
  cancel: (orderId) => api.post(`/orders/${orderId}/cancel`)
};

export const reviewsAPI = {
  add: (data) => api.post('/reviews/add', data),
  getProductReviews: (productId) => api.get(`/reviews/product/${productId}`)
};

export default api;
