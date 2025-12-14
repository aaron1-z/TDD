import axios from 'axios';
import { getToken, clearAuthData } from '../utils/auth';
import { LoginCredentials, RegisterData, Sweet, CreateSweetData, SearchParams } from '../types';

const API_URL = '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearAuthData();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data: RegisterData) => api.post('/auth/register', data),
  login: (data: LoginCredentials) => api.post('/auth/login', data),
};

export const sweetsAPI = {
  getAll: () => api.get<{ sweets: Sweet[] }>('/sweets'),
  search: (params: SearchParams) => api.get<{ sweets: Sweet[] }>('/sweets/search', { params }),
  create: (data: CreateSweetData) => api.post<{ sweet: Sweet }>('/sweets', data),
  update: (id: number, data: Partial<CreateSweetData>) =>
    api.put<{ sweet: Sweet }>(`/sweets/${id}`, data),
  delete: (id: number) => api.delete(`/sweets/${id}`),
  purchase: (id: number, quantity: number) =>
    api.post<{ sweet: Sweet }>(`/sweets/${id}/purchase`, { quantity }),
  restock: (id: number, quantity: number) =>
    api.post<{ sweet: Sweet }>(`/sweets/${id}/restock`, { quantity }),
};

export default api;

