import React, { memo } from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import StatusBadge from './StatusBadge';

/**
 * Renders a data table for leads (best for tablet and desktop views).
 * Wrapped in React.memo for optimized pure rendering checks.
 * Includes explicit touch target overrides for actions.
 */
const LeadTable = memo(({ leads, onEdit, onDelete }) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden transition-colors duration-200">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
          
          {/* Table Header */}
          <thead className="bg-slate-50 dark:bg-slate-900/50 transition-colors">
            <tr>
              <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Name
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Company
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Status
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Value (₹)
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Email
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Source
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Date Added
              </th>
              <th scope="col" className="px-6 py-4 text-right text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700 transition-colors">
            {leads.length === 0 ? (
              <tr>
                <td colSpan="8" className="px-6 py-8 text-center text-slate-500 dark:text-slate-400">
                  No leads found. Create your first lead to get started!
                </td>
              </tr>
            ) : (
              leads.map((lead) => (
                <tr key={lead.id || lead._id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors">
                  
                  {/* Name column */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-slate-800 dark:text-white">{lead.name}</div>
                    {lead.phone && <div className="text-sm text-slate-500 dark:text-slate-400">{lead.phone}</div>}
                  </td>

                  {/* Company column */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-300">
                    {lead.company}
                  </td>

                  {/* Status badge column */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={lead.status} />
                  </td>

                  {/* Value column */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                    ₹{Number(lead.value || 0).toLocaleString('en-IN')}
                  </td>


                  {/* Email column */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-300">
                    <a href={`mailto:${lead.email}`} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">
                      {lead.email}
                    </a>
                  </td>

                  {/* Source column */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
                    {lead.source}
                  </td>

                  {/* Date column */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
                    {new Date(lead.createdAt).toLocaleDateString()}
                  </td>

                  {/* Actions column */}
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="inline-flex items-center space-x-1">
                      <button
                        onClick={() => onEdit(lead)}
                        className="inline-flex items-center justify-center w-11 h-11 text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-xl transition-colors focus:outline-none cursor-pointer"
                        aria-label="Edit Lead"
                        title="Edit Lead"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => onDelete(lead.id || lead._id)}
                        className="inline-flex items-center justify-center w-11 h-11 text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-xl transition-colors focus:outline-none cursor-pointer"
                        aria-label="Delete Lead"
                        title="Delete Lead"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>

                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
});

LeadTable.displayName = 'LeadTable';

export default LeadTable;
export { LeadTable };
