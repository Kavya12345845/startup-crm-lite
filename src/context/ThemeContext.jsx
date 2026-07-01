import React, { createContext, useContext, useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

/**
 * @typedef {Object} ThemeContextType
 * @property {boolean} isDarkMode - Whether dark mode is currently active
 * @property {function(): void} toggleTheme - Toggles between light and dark mode
 */

export const ThemeContext = createContext(null);

/**
 * ThemeProvider component that wraps the application to provide global theme state.
 * Uses useLocalStorage to automatically sync the theme preference to 'startup-crm-theme'.
 * 
 * @param {{ children: React.ReactNode }} props 
 * @returns {JSX.Element}
 */
export const ThemeProvider = ({ children }) => {
  // Check system preference once on initialization
  const getInitialTheme = () => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  };

  // Sync state to localStorage using our custom hook
  const [isDarkMode, setIsDarkMode] = useLocalStorage('startup-crm-theme', getInitialTheme);

  /**
   * Toggles the dark mode state
   */
  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  // Effect to apply the dark class to the HTML document element
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const root = window.document.documentElement;
      if (isDarkMode) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  }, [isDarkMode]);

  const value = {
    isDarkMode,
    toggleTheme
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * Custom hook to consume the ThemeContext.
 * Throws a descriptive error if used outside of a ThemeProvider.
 * 
 * @returns {ThemeContextType}
 */
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === null) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
