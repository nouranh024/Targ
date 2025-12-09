import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for handling errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authApi = {
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  register: (data: { email: string; password: string; institutionName: string; phone: string }) =>
    api.post('/auth/register', data),
  forgotPassword: (email: string) =>
    api.post('/auth/forgot', { email }),
  verifyEmail: (code: string) =>
    api.post('/auth/verify', { code }),
};

// Dashboard APIs
export const dashboardApi = {
  getData: () => api.get('/dashboard'),
};

// Standards APIs
export const standardsApi = {
  getAll: () => api.get('/standards'),
  getById: (id: string) => api.get(`/standards/${id}`),
};

// Assessment APIs
export const assessmentApi = {
  get: () => api.get('/assessment'),
  submitAnswers: (data: Record<string, unknown>) =>
    api.post('/assessment/answers', data),
  uploadFile: (formData: FormData) =>
    api.post('/assessment/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

// GAP Report APIs
export const gapApi = {
  getReport: () => api.get('/report/gap'),
};

// Improvement APIs
export const improvementApi = {
  getAll: () => api.get('/improvement'),
  create: (data: Record<string, unknown>) => api.post('/improvement', data),
  update: (id: string, data: Record<string, unknown>) =>
    api.put(`/improvement/${id}`, data),
};

// Templates APIs
export const templatesApi = {
  getAll: () => api.get('/templates'),
  getById: (id: string) => api.get(`/templates/${id}`),
};

// Courses APIs
export const coursesApi = {
  getAll: () => api.get('/courses'),
  getById: (id: string) => api.get(`/courses/${id}`),
};

// Consultations APIs
export const consultationsApi = {
  getAll: () => api.get('/consultations'),
  book: (data: { date: string; time: string; topic: string }) =>
    api.post('/consultations/book', data),
};

// Settings APIs
export const settingsApi = {
  get: () => api.get('/settings'),
  update: (data: Record<string, unknown>) => api.put('/settings', data),
  getUsers: () => api.get('/users'),
  createUser: (data: Record<string, unknown>) => api.post('/users', data),
};
