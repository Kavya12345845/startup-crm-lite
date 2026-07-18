import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';

/**
 * @typedef {Object} SearchBarProps
 * @property {string} value - The actual search query string
 * @property {function(string): void} onChange - Callback triggered when search query changes (debounced)
 */

/**
 * A debounced search bar component.
 * 
 * @param {SearchBarProps} props
 * @returns {JSX.Element}
 */
const SearchBar = ({ value, onChange }) => {
  // Local state for immediate input feedback
  const [localValue, setLocalValue] = useState(value);

  // Update local state if the prop changes externally (e.g., clearing filters)
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  // Debounce logic: trigger onChange after 300ms of no typing
  useEffect(() => {
    const handler = setTimeout(() => {
      onChange(localValue);
    }, 300);

    // Cleanup timeout if the user types again before 300ms
    return () => clearTimeout(handler);
  }, [localValue, onChange]);

  const handleClear = () => {
    setLocalValue('');
    onChange('');
  };

  return (
    <div className="relative w-full max-w-md">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search size={18} className="text-slate-400 dark:text-slate-500" />
      </div>
      <input
        type="text"
        className="block w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-700 rounded-lg leading-5 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-shadow"
        placeholder="Search by name, company, or email..."
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        aria-label="Search leads"
      />
      {localValue && (
        <button
          onClick={handleClear}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 focus:outline-none"
          aria-label="Clear search"
          type="button"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
