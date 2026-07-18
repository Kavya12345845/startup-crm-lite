import api from './api';

/**
 * Authentication service functions connecting frontend routes to backend auth endpoints.
 */
const authService = {
  /**
   * Registers a new user account.
   * 
   * @param {string} name - Full user name
   * @param {string} email - Unique email
   * @param {string} password - Minimum 6 character password
   * @returns {Promise<Object>} Backend response data contains token and user object
   */
  register: async (name, email, password) => {
    const response = await api.post('/auth/register', { name, email, password });
    return response.data;
  },

  /**
   * Log in an existing user.
   * 
   * @param {string} email - Registered email
   * @param {string} password - User password
   * @returns {Promise<Object>} Backend response data contains token and user object
   */
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  /**
   * Retrieves profile details of the authenticated user.
   * 
   * @returns {Promise<Object>} Backend response data contains user details
   */
  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },

  /**
   * Updates profile information (e.g. name, password) of logged-in user.
   * 
   * @param {Object} data - Profile update parameters ({ name, password, oldPassword })
   * @returns {Promise<Object>} Backend response data contains updated user details
   */
  updateProfile: async (data) => {
    const response = await api.put('/auth/profile', data);
    return response.data;
  },

  /**
   * Triggers logout flow, clears client-side credentials.
   * Server JWT is stateless, so we hit the endpoint then clear token.
   */
  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (e) {
      console.warn('Backend logout call failed or network unreachable.', e);
    } finally {
      localStorage.removeItem('crm-token');
    }
  },
};

export default authService;
