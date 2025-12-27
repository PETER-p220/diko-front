import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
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

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('userType');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data: { username: string; email: string; password: string; phone?: string; location_lat?: number; location_long?: number }) =>
    api.post('/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/login', data),
  registerProvider: (data: { name: string; email: string; password: string; address?: string; phone?: string; location_lat?: number; location_long?: number }) =>
    api.post('/register-provider', data),
  loginProvider: (data: { email: string; password: string }) =>
    api.post('/login-provider', data),
  registerAgent: (data: { name: string; phone: string; email?: string; password: string; vehicle_type?: string; license_number?: string; location_lat?: number; location_long?: number }) =>
    api.post('/register-agent', data),
  loginAgent: (data: { phone: string; password: string }) =>
    api.post('/login-agent', data),
  getUser: () => api.get('/user'),
  logout: () => api.post('/logout'),
};

// Providers API
export const providersAPI = {
  getAll: () => api.get('/providers'),
  getById: (id: number) => api.get(`/providers/${id}`),
  getProfile: () => api.get('/provider/profile'),
  updateProfile: (data: any) => api.put('/provider/profile', data),
};

// Menu Items API
export const menuItemsAPI = {
  getByProvider: (providerId: number) => api.get(`/providers/${providerId}/menu-items`),
  getById: (id: number) => api.get(`/menu-items/${id}`),
  getMyMenuItems: () => api.get('/provider/menu-items'),
  create: (data: { name: string; description?: string; price: number; is_available?: boolean }) =>
    api.post('/provider/menu-items', data),
  update: (id: number, data: { name?: string; description?: string; price?: number; is_available?: boolean }) =>
    api.put(`/provider/menu-items/${id}`, data),
  delete: (id: number) => api.delete(`/provider/menu-items/${id}`),
};

// Orders API
export const ordersAPI = {
  getAll: () => api.get('/orders'),
  getById: (id: number) => api.get(`/orders/${id}`),
  create: (data: { provider_id: number; items: Array<{ menu_item_id: number; quantity: number }>; delivery_address?: string; delivery_lat?: number; delivery_long?: number; notes?: string }) =>
    api.post('/orders', data),
  cancel: (id: number) => api.put(`/orders/${id}/cancel`),
  getProviderOrders: () => api.get('/provider/orders'),
  accept: (id: number) => api.put(`/provider/orders/${id}/accept`),
  decline: (id: number) => api.put(`/provider/orders/${id}/decline`),
};

// Delivery Agents API
export const deliveryAgentsAPI = {
  getProfile: () => api.get('/agent/profile'),
  updateProfile: (data: any) => api.put('/agent/profile', data),
  updateAvailability: (is_available: boolean) => api.put('/agent/availability', { is_available }),
  getAssignments: () => api.get('/agent/assignments'),
  confirmAssignment: (id: number) => api.put(`/agent/assignments/${id}/confirm`),
  pickup: (id: number) => api.put(`/agent/assignments/${id}/pickup`),
  deliver: (id: number) => api.put(`/agent/assignments/${id}/deliver`),
};

export default api;

