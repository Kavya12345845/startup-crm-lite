import React, { useMemo } from 'react';

/**
 * @typedef {Object} FilterBarProps
 * @property {string} activeFilter - The currently selected filter
 * @property {function(string): void} onFilterChange - Callback when a filter is selected
 * @property {Array} leads - Array of leads used to calculate counts
 */

/**
 * A horizontal scrollable bar of filter buttons with lead counts.
 * 
 * @param {FilterBarProps} props
 * @returns {JSX.Element}
 */
const FilterBar = ({ activeFilter, onFilterChange, leads }) => {
  const filters = ['All', 'New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won', 'Lost'];

  // Calculate counts for each filter category
  const counts = useMemo(() => {
    const countsMap = { All: leads.length };
    
    // Initialize other filters to 0
    filters.forEach(f => {
      if (f !== 'All') countsMap[f] = 0;
    });

    // Tally up counts
    leads.forEach(lead => {
      if (countsMap[lead.status] !== undefined) {
        countsMap[lead.status]++;
      }
    });

    return countsMap;
  }, [leads]);

  return (
    <div className="flex overflow-x-auto py-2 -mx-2 px-2 scrollbar-hide space-x-2">
      {filters.map((filter) => {
        const isActive = activeFilter === filter;
        const count = counts[filter] || 0;
        
        return (
          <button
            key={filter}
            onClick={() => onFilterChange(filter)}
            className={`
              flex items-center whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 dark:focus:ring-offset-slate-900
              ${isActive 
                ? 'bg-blue-600 text-white shadow-sm' 
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-800 dark:hover:text-white'
              }
            `}
          >
            {filter}
            <span 
              className={`ml-2 text-xs py-0.5 px-2 rounded-full transition-colors ${
                isActive ? 'bg-blue-500 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default FilterBar;
