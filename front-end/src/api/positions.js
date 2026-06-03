import api from './client';

export const getPositions = () => api.get('/api/positions/positions');
export const getPositionById = (id) => api.get(`/api/positions/positions/${id}`);
export const createPosition = (data) => api.post('/api/positions/positions', data);
export const updatePosition = (id, data) => api.put(`/api/positions/positions/${id}`, data);
export const deletePosition = (id) => api.delete(`/api/positions/positions/${id}`);
