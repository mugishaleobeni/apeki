import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const StudentService = {
    getAll: () => api.get('/students'),
    getById: (id) => api.get(`/students/${id}`),
    create: (data) => api.post('/students', data),
    update: (id, data) => api.put(`/students/${id}`, data),
    delete: (id) => api.delete(`/students/${id}`),
};

export const CompanyService = {
    getAll: () => api.get('/companies'),
    create: (data) => api.post('/companies', data),
    update: (id, data) => api.put(`/companies/${id}`, data),
    delete: (id) => api.delete(`/companies/${id}`),
};

export const InternshipService = {
    getAll: () => api.get('/internship'),
    create: (data) => api.post('/internship', data),
    update: (id, data) => api.put(`/internship/${id}`, data),
    delete: (id) => api.delete(`/internship/${id}`),
};

export default api;
