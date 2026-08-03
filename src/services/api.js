import axios from 'axios';
import toast from 'react-hot-toast';

const getApiBaseUrl = () => {
  const isLocalhost = typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  if (!isLocalhost) {
    let rawUrl = typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL
      ? import.meta.env.VITE_API_URL.trim()
      : '';

    if (!rawUrl) {
      rawUrl = 'https://startup-crm-lite-production-cb37.up.railway.app/api';
    }

    // Ensure URL has http:// or https:// protocol to prevent relative path concatenation
    if (!rawUrl.startsWith('http://') && !rawUrl.startsWith('https://')) {
      rawUrl = `https://${rawUrl}`;
    }

    // Ensure URL ends with /api
    if (!rawUrl.endsWith('/api')) {
      rawUrl = `${rawUrl.replace(/\/+$/, '')}/api`;
    }

    return rawUrl;
  }

  return 'http://localhost:5000/api';
};

// Create Axios instance utilizing a normalized API base URL from Vite environment variables
const api = axios.create({
  baseURL: getApiBaseUrl(),
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request Interceptor
 * Dynamically appends the Authorization JWT token header to outgoing requests.
 */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('crm-token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor
 * Intercepts responses to handle session expiration (401) and network failures.
 */
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Check if it's a network error (no connection)
    if (!error.response) {
      toast.error('Cannot connect to server. Check your connection.', {
        id: 'network-error-toast', // Prevents toast spamming
      });
      return Promise.reject(error);
    }

    const { status } = error.response;
    const backendMessage = error.response?.data?.message || 'Request failed';

    // Handle expired or invalid JWT token (401 Unauthorized)
    if (status === 401) {
      console.warn('[API Interceptor] 401 Unauthorized detected. Clearing session.');
      
      // Clear storage
      localStorage.removeItem('crm-token');
      
      // Redirect to login if not already on the login/register page
      const currentPath = window.location.pathname;
      if (currentPath !== '/login' && currentPath !== '/register') {
        toast.error('Session expired. Please login again.', {
          id: 'session-expiry-toast',
        });
        // Force redirect to login page
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

export default api;
export { api };
