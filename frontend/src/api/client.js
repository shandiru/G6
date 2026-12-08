// Configured Axios client with httpOnly credentials, automatic CSRF token handling, and safe image URL helpers.
import axios from 'axios';

const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');

export const api = axios.create({
  baseURL: `${API_BASE}/api`,
  withCredentials: true,
  timeout: 15000,
});

let cachedCsrfToken = '';

export async function ensureCsrfToken(forceRefresh = false) {
  if (cachedCsrfToken && !forceRefresh) {
    return cachedCsrfToken;
  }
  const { data } = await api.get('/auth/csrf-token');
  cachedCsrfToken = data?.csrfToken || '';
  return cachedCsrfToken;
}

api.interceptors.request.use(async (config) => {
  const method = (config.method || 'get').toUpperCase();
  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    const token = await ensureCsrfToken();
    if (token) {
      config.headers = config.headers || {};
      config.headers['X-CSRF-Token'] = token;
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error?.config;
    if (error?.response?.status === 403 && original && !original._csrfRetried) {
      original._csrfRetried = true;
      const freshToken = await ensureCsrfToken(true);
      original.headers = original.headers || {};
      original.headers['X-CSRF-Token'] = freshToken;
      return api(original);
    }
    return Promise.reject(error);
  }
);

export function resolveImageUrl(pathOrUrl) {
  if (!pathOrUrl || typeof pathOrUrl !== 'string') return '';
  if (pathOrUrl.startsWith('/uploads/')) {
    return `${API_BASE}${pathOrUrl}`;
  }
  if (pathOrUrl.startsWith('/') || pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  return '';
}

export function getErrorMessage(err, fallback = 'Something went wrong. Please try again.') {
  return err?.response?.data?.message || fallback;
}
