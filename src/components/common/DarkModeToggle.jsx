import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

/**
 * A toggle switch component for changing between Light and Dark mode.
 * 
 * @returns {JSX.Element}
 */
const DarkModeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`
        relative flex items-center justify-between w-14 h-7 rounded-full p-1 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900
        ${isDarkMode ? 'bg-blue-600' : 'bg-slate-300'}
      `}
      aria-label="Toggle Dark Mode"
      title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      <span className="sr-only">Toggle dark mode</span>
      
      {/* Sun Icon (Left) */}
      <Sun size={14} className="text-white" />
      
      {/* Moon Icon (Right) */}
      <Moon size={14} className="text-white" />
      
      {/* Sliding thumb */}
      <span
        className={`
          absolute top-1 left-1 bg-white w-5 h-5 rounded-full shadow-sm transform transition-transform duration-300 ease-in-out
          ${isDarkMode ? 'translate-x-7' : 'translate-x-0'}
        `}
      />
    </button>
  );
};

export default DarkModeToggle;
