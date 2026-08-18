let onUnauthorized = null;

export const setUnauthorizedHandler = (handler) => {
  onUnauthorized = handler;
};

export const triggerUnauthorized = () => {
  onUnauthorized?.();
};

export const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export default API_BASE_URL;
