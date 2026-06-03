import api from './client';

export const getDepartments = () => api.get('/api/departments/departments');
export const getDepartmentById = (id) => api.get(`/api/departments/departments/${id}`);
export const createDepartment = (data) => api.post('/api/departments/departments', data);
export const updateDepartment = (id, data) => api.put(`/api/departments/departments/${id}`, data);
export const deleteDepartment = (id) => api.delete(`/api/departments/departments/${id}`);
