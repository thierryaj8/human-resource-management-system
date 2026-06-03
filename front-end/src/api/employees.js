import api from './client';

export const getEmployees = () => api.get('/api/employees/employees');
export const getEmployeeById = (id) => api.get(`/api/employees/employees/${id}`);
export const createEmployee = (data) => api.post('/api/employees/employees', data);
export const updateEmployee = (id, data) => api.put(`/api/employees/employees/${id}`, data);
export const deleteEmployee = (id) => api.delete(`/api/employees/employees/${id}`);
