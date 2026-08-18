import api from './api.js';

export const register = async (data) => {
  const response = await api.post('/auth/register', data);
  return response.data.data;
};

export const login = async (data) => {
  const response = await api.post('/auth/login', data);
  return response.data.data;
};

export const getProfile = async () => {
  const response = await api.get('/auth/profile');
  return response.data.data.user;
};

export default { register, login, getProfile };
