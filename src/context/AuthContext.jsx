import React, { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';

const AuthContext = createContext(null);

/**
 * AuthProvider component that wraps the app to provide global user session state.
 * Restores session automatically on initialization if a JWT token is saved in localStorage.
 * 
 * @param {{ children: React.ReactNode }} props
 * @returns {JSX.Element}
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize and check for stored session on component mount
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const storedToken = localStorage.getItem('crm-token');
        if (!storedToken) {
          setToken(null);
          setUser(null);
          setIsLoading(false);
          return;
        }

        setToken(storedToken);
        const response = await authService.getProfile();
        if (response?.success && response?.data) {
          setUser(response.data);
        } else {
          localStorage.removeItem('crm-token');
          setToken(null);
          setUser(null);
        }
      } catch (error) {
        console.error('[AuthContext] Failed to restore session:', error?.message || error);
        localStorage.removeItem('crm-token');
        setToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    restoreSession();
  }, []);

  /**
   * Performs user log in.
   * Saves the received JWT token in localStorage and sets session states.
   * 
   * @param {string} email
   * @param {string} password
   */
  const login = async (email, password) => {
    setIsLoading(true);
    try {
      const response = await authService.login(email, password);
      // response contains { success: true, data: { token, user } }
      if (response.success && response.data) {
        const { token: jwtToken, user: userData } = response.data;
        localStorage.setItem('crm-token', jwtToken);
        setToken(jwtToken);
        setUser(userData);
        return { success: true };
      }
      return { success: false, message: response.message || 'Login failed' };
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed';
      return { success: false, message };
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Registers a new user account.
   * Logs in automatically on success.
   * 
   * @param {string} name
   * @param {string} email
   * @param {string} password
   */
  const register = async (name, email, password) => {
    setIsLoading(true);
    try {
      const response = await authService.register(name, email, password);
      if (response.success && response.data) {
        const { token: jwtToken, user: userData } = response.data;
        localStorage.setItem('crm-token', jwtToken);
        setToken(jwtToken);
        setUser(userData);
        return { success: true };
      }
      return { success: false, message: response.message || 'Registration failed' };
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed';
      return { success: false, message };
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Clears state and logs the user out.
   */
  const logout = async () => {
    setIsLoading(true);
    try {
      await authService.logout();
    } catch (error) {
      console.error('[AuthContext] Server logout failed:', error);
    } finally {
      setToken(null);
      setUser(null);
      setIsLoading(false);
    }
  };

  const value = {
    user,
    token,
    isLoading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Custom hook to consume the AuthContext safely.
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
