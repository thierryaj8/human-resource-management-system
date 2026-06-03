import api from './client';

export const login = (data) => api.post('/api/auth/login', data);
export const logout = () => api.get('/api/auth/logout');
export const getProfile = () => api.get('/api/auth/profile');
export const updateAvatar = (avatar) => api.put('/api/auth/avatar', { avatar });
