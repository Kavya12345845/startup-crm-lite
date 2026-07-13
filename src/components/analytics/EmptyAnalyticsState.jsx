import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Plus } from 'lucide-react';

/**
 * Empty state shown when no leads exist in the CRM.
 * Supported in both light and dark modes.
 */
const EmptyAnalyticsState = () => (
  <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-16 flex flex-col items-center justify-center text-center min-h-[400px] transition-colors duration-200 shadow-sm">
    <div className="p-5 bg-blue-500/10 dark:bg-blue-500/20 rounded-2xl mb-6">
      <BarChart3 size={48} className="text-blue-600 dark:text-blue-400" />
    </div>
    <h3 className="text-slate-800 dark:text-white text-xl font-bold mb-2 transition-colors">No analytics available yet</h3>
    <p className="text-slate-550 dark:text-slate-400 text-sm max-w-sm mb-8 transition-colors">
      Add your first lead to start tracking business performance. Charts and insights will appear here automatically.
    </p>
    <Link
      to="/leads"
      className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-550 text-white rounded-xl font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-blue-600/25"
    >
      <Plus size={18} />
      Add Lead
    </Link>
  </div>
);

export default memo(EmptyAnalyticsState);
