import axios from 'axios';

// In production, use relative URL or configured API URL
const API_URL = process.env.REACT_APP_API_URL || 
  (process.env.NODE_ENV === 'production' ? '/api' : 'http://localhost:5000/api');

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getMe: () => api.get('/auth/me'),
};

// Books API
export const booksAPI = {
  getAll: () => api.get('/books'),
  getById: (id) => api.get(`/books/${id}`),
  download: (id) => api.get(`/books/${id}/download`, { responseType: 'blob' }),
};

// Payments API
export const paymentsAPI = {
  create: (paymentData) => api.post('/payments/create', paymentData),
  getMyPayments: () => api.get('/payments/my-payments'),
};

// Users API
export const usersAPI = {
  getMyBooks: () => api.get('/users/my-books'),
};

// Subscription API
export const subscriptionAPI = {
  getPrice: () => api.get('/subscription/price'),
};

// Admin API
export const adminAPI = {
  getUsers: () => api.get('/admin/users'),
  activateUser: (userId) => api.put(`/admin/users/${userId}/activate`),
  deactivateUser: (userId) => api.put(`/admin/users/${userId}/deactivate`),
  getPayments: () => api.get('/admin/payments'),
  getBooks: () => api.get('/admin/books'),
  createBook: (bookData) => {
    const formData = new FormData();
    Object.keys(bookData).forEach(key => {
      if (bookData[key] !== null && bookData[key] !== undefined) {
        formData.append(key, bookData[key]);
      }
    });
    return api.post('/admin/books', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  updateBook: (id, bookData) => {
    const formData = new FormData();
    Object.keys(bookData).forEach(key => {
      if (bookData[key] !== null && bookData[key] !== undefined) {
        formData.append(key, bookData[key]);
      }
    });
    return api.put(`/admin/books/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  deleteBook: (id) => api.delete(`/admin/books/${id}`),
};

export default api;

