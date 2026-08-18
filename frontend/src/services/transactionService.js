import api from './api.js';

export const getCategories = async () => {
  const response = await api.get('/transactions/categories');
  return response.data.data;
};

export const getTransactions = async (params = {}) => {
  const response = await api.get('/transactions', { params });
  return response.data.data;
};

export const getTransaction = async (id) => {
  const response = await api.get(`/transactions/${id}`);
  return response.data.data.transaction;
};

export const createTransaction = async (data) => {
  const response = await api.post('/transactions', data);
  return response.data.data.transaction;
};

export const updateTransaction = async (id, data) => {
  const response = await api.put(`/transactions/${id}`, data);
  return response.data.data.transaction;
};

export const deleteTransaction = async (id) => {
  await api.delete(`/transactions/${id}`);
};

export default {
  getCategories,
  getTransactions,
  getTransaction,
  createTransaction,
  updateTransaction,
  deleteTransaction,
};
