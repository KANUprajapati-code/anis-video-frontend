import axios from 'axios';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

export const api = axios.create({
  baseURL: `${API_BASE}/api`,
  timeout: 30000,
});

export function resolveMediaUrl(url = '') {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url;
  }
  // Serve static demo showcase assets directly from the frontend Edge CDN (no backend cold start)
  if (url.startsWith('/uploads/public/demo/')) {
    return url;
  }
  return `${API_BASE}${url.startsWith('/') ? '' : '/'}${url}`;
}

export function getAdminAuthHeaders() {
  const token = localStorage.getItem('ras_admin_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}
