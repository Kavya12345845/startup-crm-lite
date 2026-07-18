import React, { createContext, useContext, useState, useEffect } from 'react';

/**
 * @typedef {Object} ThemeContextType
 * @property {boolean} isDarkMode - Whether dark mode is currently active
 * @property {function(): void} toggleTheme - Toggles between light and dark mode
 */

export const ThemeContext = createContext(null);

/**
 * ThemeProvider component that wraps the application to provide global theme state.
 * Refactored to manage state dynamically, sync with documentElement classes and localStorage.
 */
export const ThemeProvider = ({ children }) => {
  // Load initial theme preference from localStorage or system scheme
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('startup-crm-theme');
    if (savedTheme !== null) {
      return savedTheme === 'true';
    }
    // Fallback to system settings
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  /**
   * Toggles the theme, syncs it to document element classes, and saves to localStorage.
   */
  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const nextMode = !prev;
      
      // Save directly to localStorage as string
      localStorage.setItem('startup-crm-theme', String(nextMode));
      
      // Apply class directly to html root node
      const root = window.document.documentElement;
      if (nextMode) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
      
      return nextMode;
    });
  };

  // Sync class on initial mount and state changes
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  const value = {
    isDarkMode,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * Custom hook to consume ThemeContext.
 */
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === null) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
