import axios from 'axios';
import toast from 'react-hot-toast';

// Create Axios instance utilizing base URL from Vite environment variables
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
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
