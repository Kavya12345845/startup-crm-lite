import React from 'react';
import { SearchX, FolderOpen } from 'lucide-react';

/**
 * @typedef {Object} EmptyStateProps
 * @property {boolean} hasNoLeadsTotal - True if there are absolutely no leads in the system yet
 * @property {function(): void} onClearFilters - Callback to clear current search/filters
 */

/**
 * Renders an empty state when no leads match filters, or when there are no leads at all.
 * 
 * @param {EmptyStateProps} props
 * @returns {JSX.Element}
 */
const EmptyState = ({ hasNoLeadsTotal, onClearFilters }) => {
  if (hasNoLeadsTotal) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 border-dashed">
        <div className="bg-blue-50 dark:bg-blue-900/30 text-blue-500 dark:text-blue-400 p-4 rounded-full mb-4">
          <FolderOpen size={32} />
        </div>
        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">No leads yet</h3>
        <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-6">
          You haven't added any leads to the CRM yet. Click the "Add Lead" button to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 border-dashed">
      <div className="bg-slate-50 dark:bg-slate-900/50 text-slate-400 dark:text-slate-500 p-4 rounded-full mb-4">
        <SearchX size={32} />
      </div>
      <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">No leads found</h3>
      <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-6">
        We couldn't find any leads matching your current search and filter criteria.
      </p>
      <button
        onClick={onClearFilters}
        className="px-4 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 dark:focus:ring-offset-slate-900"
      >
        Clear all filters
      </button>
    </div>
  );
};

export default EmptyState;
