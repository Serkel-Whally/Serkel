import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  
  register: (userData: {
    name: string;
    email: string;
    password: string;
    role: string;
  }) => api.post('/auth/register', userData),
  
  getCurrentUser: () => api.get('/auth/me'),
  
  updateProfile: (userData: any) => api.put('/auth/profile', userData),
  
  deleteAccount: () => api.delete('/auth/account'),
  
  logout: () => api.post('/auth/logout'),
};

// Projects API
export const projectsAPI = {
  getAll: (params?: any) => api.get('/projects', { params }),
  
  getById: (id: string) => api.get(`/projects/${id}`),
  
  create: (projectData: any) => api.post('/projects', projectData),
  
  update: (id: string, projectData: any) => api.put(`/projects/${id}`, projectData),
  
  delete: (id: string) => api.delete(`/projects/${id}`),
  
  getStats: () => api.get('/projects/stats/overview'),
};

// Tasks API
export const tasksAPI = {
  getAll: (params?: any) => api.get('/tasks', { params }),
  
  getById: (id: string) => api.get(`/tasks/${id}`),
  
  create: (taskData: any) => api.post('/tasks', taskData),
  
  update: (id: string, taskData: any) => api.put(`/tasks/${id}`, taskData),
  
  delete: (id: string) => api.delete(`/tasks/${id}`),
  
  getStats: () => api.get('/tasks/stats/overview'),
};

// Users API
export const usersAPI = {
  getAll: (params?: any) => api.get('/users', { params }),
  
  getById: (id: string) => api.get(`/users/${id}`),
  
  update: (id: string, userData: any) => api.put(`/users/${id}`, userData),
  
  delete: (id: string) => api.delete(`/users/${id}`),
};

export default api;






