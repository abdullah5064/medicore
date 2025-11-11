import axios from 'axios';
// File Location: frontend/src/services/api.js

// Dynamically read API URL from .env file
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach token if available for every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Automatically handle unauthenticated errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authAPI = {
  register: (email, password, full_name, role) =>
    api.post('/api/auth/register', { email, password, full_name, role }),
  login: (email, password) =>
    api.post('/api/auth/login', { email, password }),
};

// Patient endpoints
export const patientAPI = {
  createProfile: (data) => api.post('/api/patients/', data),
  getProfile: (patientId) => api.get(`/api/patients/${patientId}`),
  updateProfile: (patientId, data) => api.put(`/api/patients/${patientId}`, data),
};

// Appointment endpoints (example, expand as needed):
export const appointmentAPI = {
  bookAppointment: (data) => api.post('/api/appointments/', data),
  getAppointment: (appointmentId) => api.get(`/api/appointments/${appointmentId}`),
  updateAppointment: (appointmentId, data) => api.put(`/api/appointments/${appointmentId}`, data),
  getPatientAppointments: (patientId) => api.get(`/api/appointments/patient/${patientId}`),
  getDoctorAppointments: (doctorId) => api.get(`/api/appointments/doctor/${doctorId}`),
};

export default api;
