import React, { createContext, useContext, useState, useEffect } from 'react';

const getInitialDarkMode = () => {
  if (typeof window === 'undefined') {
    return false;
  }

  const savedTheme = window.localStorage.getItem('startup-crm-theme');
  if (savedTheme !== null) {
    return savedTheme === 'true';
  }

  if (window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  return false;
};

const applyThemeToDocument = (isDarkMode) => {
  if (typeof window === 'undefined') {
    return;
  }

  const root = window.document.documentElement;
  root.classList.toggle('dark', isDarkMode);
};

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
  const [isDarkMode, setIsDarkMode] = useState(() => getInitialDarkMode());

  useEffect(() => {
    applyThemeToDocument(isDarkMode);
    window.localStorage.setItem('startup-crm-theme', String(isDarkMode));
  }, [isDarkMode]);

  /**
   * Toggles the theme, syncs it to document element classes, and saves to localStorage.
   */
  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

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
