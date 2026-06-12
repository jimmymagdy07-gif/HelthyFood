import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api',
  withCredentials: true,
});

// Attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auto-refresh on 401
api.interceptors.response.use(
  (res) => res,
  async (err) => {
    const original = err.config;
    if (err.response?.status === 401 && !original._retry) {
      original._retry = true;
      try {
        const { data } = await axios.post(
          `${import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api'}/auth/refresh`,
          {},
          { withCredentials: true }
        );
        localStorage.setItem('accessToken', data.accessToken);
        original.headers.Authorization = `Bearer ${data.accessToken}`;
        return api(original);
      } catch {
        localStorage.removeItem('accessToken');
        window.location.href = '/login';
      }
    }
    return Promise.reject(err);
  }
);

export default api;

// ===== API helpers =====
export const authApi = {
  login: (phone: string, password: string) => api.post('/auth/login', { phone, password }),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
};

export const ordersApi = {
  list: (params?: Record<string, unknown>) => api.get('/admin/orders', { params }),
  get: (id: string) => api.get(`/admin/orders/${id}`),
  updateStatus: (id: string, status: string) => api.put(`/admin/orders/${id}/status`, { status }),
  notify: (id: string) => api.post(`/admin/orders/${id}/notify`),
};

export const productsApi = {
  list: (params?: Record<string, unknown>) => api.get('/admin/products', { params }),
  create: (data: unknown) => api.post('/admin/products', data),
  update: (id: string, data: unknown) => api.put(`/admin/products/${id}`, data),
  updateStock: (id: string, stock: number) => api.put(`/admin/products/${id}/stock`, { stock }),
  delete: (id: string) => api.delete(`/admin/products/${id}`),
  categories: () => api.get('/categories'),
};

export const customersApi = {
  list: (params?: Record<string, unknown>) => api.get('/admin/customers', { params }),
  get: (id: string) => api.get(`/admin/customers/${id}`),
  addNote: (id: string, note: string) => api.put(`/admin/customers/${id}/note`, { note }),
};

export const statsApi = {
  summary: () => api.get('/admin/stats'),
  revenue: () => api.get('/admin/stats/revenue'),
  topProducts: () => api.get('/admin/stats/top-products'),
};

export const promosApi = {
  list: () => api.get('/admin/promos'),
  create: (data: unknown) => api.post('/admin/promos', data),
  update: (id: string, data: unknown) => api.put(`/admin/promos/${id}`, data),
  delete: (id: string) => api.delete(`/admin/promos/${id}`),
};

export const settingsApi = {
  get: () => api.get('/admin/settings'),
  update: (data: Record<string, string>) => api.put('/admin/settings', data),
};
