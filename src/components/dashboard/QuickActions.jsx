import React from 'react';
import { PlusCircle, List, Download } from 'lucide-react';

/**
 * Renders quick action buttons for common dashboard tasks.
 * 
 * @returns {JSX.Element}
 */
const QuickActions = () => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col h-full transition-colors duration-200">
      <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Quick Actions</h3>
      
      <div className="space-y-3 flex-1 flex flex-col justify-center">
        <button 
          className="w-full flex items-center justify-center px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200"
          type="button"
        >
          <PlusCircle size={18} className="mr-2" />
          Add New Lead
        </button>
        
        <button 
          className="w-full flex items-center justify-center px-4 py-2.5 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600 font-medium rounded-lg transition-colors duration-200"
          type="button"
        >
          <List size={18} className="mr-2" />
          View All Leads
        </button>
        
        <button 
          className="w-full flex items-center justify-center px-4 py-2.5 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600 font-medium rounded-lg transition-colors duration-200"
          type="button"
        >
          <Download size={18} className="mr-2" />
          Export Data
        </button>
      </div>
    </div>
  );
};

export default QuickActions;
