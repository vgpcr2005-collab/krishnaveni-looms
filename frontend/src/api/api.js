import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

const isOfflineError = (err) => {
  const code = err?.code;
  const status = err?.response?.status;
  return !err?.response || code === 'ERR_NETWORK' || code === 'ECONNREFUSED' || status === 0 || status >= 500;
};

const createOfflineAuthError = (message = 'Invalid credentials') => {
  const error = new Error(message);
  error.response = { status: 401, data: { message } };
  return error;
};

const getOfflinePasswordStore = () => {
  try {
    return JSON.parse(localStorage.getItem('offline-passwords') || '{}');
  } catch {
    return {};
  }
};

const saveOfflinePassword = (email, password) => {
  const store = getOfflinePasswordStore();
  store[email] = password;
  localStorage.setItem('offline-passwords', JSON.stringify(store));
};

const verifyOfflinePassword = (email, password) => {
  const store = getOfflinePasswordStore();
  if (store[email] === password) return true;

  try {
    const storedUser = JSON.parse(localStorage.getItem('user') || 'null');
    return storedUser?.email === email && storedUser?.password === password;
  } catch {
    return false;
  }
};

const buildOfflineAuthResponse = (payload, mode) => {
  const email = payload.email || '';
  const password = payload.password || '';
  const user = {
    id: Date.now().toString(),
    email,
    phone: payload.phone || '',
    firstName: payload.firstName || payload.name || '',
    lastName: payload.lastName || '',
    password,
    ...payload.user
  };
  const token = `offline-${mode}-${Date.now()}`;

  if (email) {
    saveOfflinePassword(email, password);
  }

  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));

  return {
    data: {
      user,
      token,
      message: mode === 'register'
        ? 'Registration successful (offline mode).'
        : 'Login successful (offline mode).'
    }
  };
};

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: async (data) => {
    try {
      return await api.post('/auth/register', data);
    } catch (err) {
      if (isOfflineError(err)) {
        return buildOfflineAuthResponse(data, 'register');
      }
      throw err;
    }
  },
  login: async (data) => {
    try {
      return await api.post('/auth/login', data);
    } catch (err) {
      if (isOfflineError(err)) {
        const email = data.email || '';
        const password = data.password || '';
        const storedUser = JSON.parse(localStorage.getItem('user') || 'null');
        const isDemoLogin = email === 'demo@example.com' && password === 'demo123';

        if (isDemoLogin || (email && verifyOfflinePassword(email, password))) {
          const token = `offline-login-${Date.now()}`;
          const fallbackUser = storedUser || { email, firstName: 'Demo', lastName: 'User', password };
          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify(fallbackUser));
          return { data: { user: fallbackUser, token, message: 'Login successful (offline mode).' } };
        }

        throw createOfflineAuthError('Invalid password');
      }
      throw err;
    }
  },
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
