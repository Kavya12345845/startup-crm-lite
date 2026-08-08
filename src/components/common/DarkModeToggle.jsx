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
        relative flex items-center justify-between w-14 h-7 rounded-full p-1 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 cursor-pointer
        ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}
      `}
      aria-label="Toggle Dark Mode"
      title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      <span className="sr-only">Toggle dark mode</span>
      
      {/* Sun Icon (Left) */}
      <Sun size={14} className={isDarkMode ? 'text-slate-400' : 'text-amber-500'} />
      
      {/* Moon Icon (Right) */}
      <Moon size={14} className={isDarkMode ? 'text-amber-300' : 'text-slate-400'} />
      
      {/* Sliding thumb */}
      <span
        className={`
          absolute top-1 left-1 bg-white dark:bg-slate-900 w-5 h-5 rounded-full shadow-md transform transition-transform duration-300 ease-in-out flex items-center justify-center
          ${isDarkMode ? 'translate-x-7' : 'translate-x-0'}
        `}
      />
    </button>
  );
};

export default DarkModeToggle;
