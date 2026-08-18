import api from './api.js';

export const getDashboard = async (params = {}) => {
  const response = await api.get('/analytics/dashboard', { params });
  return response.data.data.dashboard;
};

export const getOverview = async (params = {}) => {
  const response = await api.get('/analytics/overview', { params });
  return response.data.data.overview;
};

export const getMonthly = async (params = {}) => {
  const response = await api.get('/analytics/monthly', { params });
  return response.data.data.monthly;
};

export const getYearly = async (params = {}) => {
  const response = await api.get('/analytics/yearly', { params });
  return response.data.data.yearly;
};

export const getCategoryBreakdown = async (type, params = {}) => {
  const response = await api.get('/analytics/categories', {
    params: { type, ...params },
  });
  return response.data.data.breakdown;
};

export const getRecent = async (limit = 10) => {
  const response = await api.get('/analytics/recent', { params: { limit } });
  return response.data.data.recentTransactions;
};

export default {
  getDashboard,
  getOverview,
  getMonthly,
  getYearly,
  getCategoryBreakdown,
  getRecent,
};
