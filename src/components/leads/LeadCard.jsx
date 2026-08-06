import React, { memo } from 'react';
import { Mail, Phone, Edit2, Trash2, Building2, IndianRupee } from 'lucide-react';
import StatusBadge from './StatusBadge';

/**
 * Renders a single lead as a card for mobile/grid view.
 * Wrapped in React.memo for rendering optimization.
 * Tap targets optimized to 44x44px minimum for mobile interfaces.
 */
const LeadCard = memo(({ lead, onEdit, onDelete }) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm p-5 flex flex-col h-full hover:shadow-md dark:hover:border-slate-600 transition-all duration-200">
      
      {/* Card Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="min-w-0 flex-1 mr-2">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white truncate">{lead.name}</h3>
          <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mt-1">
            <Building2 size={14} className="mr-1.5 flex-shrink-0" />
            <span className="truncate">{lead.company}</span>
          </div>
        </div>
        <StatusBadge status={lead.status} />
      </div>

      {/* Card Body (Contact Info & Money Value) */}
      <div className="flex-1 space-y-2 mb-6">
        <div className="flex items-center text-sm font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-lg w-fit">
          <IndianRupee size={14} className="mr-1 flex-shrink-0" />
          <span>{Number(lead.value || 0).toLocaleString('en-IN')}</span>
        </div>
        <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
          <Mail size={16} className="mr-2 text-slate-400 dark:text-slate-500 flex-shrink-0" />
          <a href={`mailto:${lead.email}`} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors truncate">
            {lead.email}
          </a>
        </div>
        {lead.phone && (
          <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
            <Phone size={16} className="mr-2 text-slate-400 dark:text-slate-500 flex-shrink-0" />
            <a href={`tel:${lead.phone}`} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors truncate">
              {lead.phone}
            </a>
          </div>
        )}
      </div>


      {/* Card Footer (Actions) */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-end space-x-2 mt-auto transition-colors duration-200">
        <button
          onClick={() => onEdit(lead)}
          className="w-11 h-11 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
          aria-label={`Edit ${lead.name}`}
          title="Edit Lead"
        >
          <Edit2 size={18} />
        </button>
        <button
          onClick={() => onDelete(lead.id || lead._id)}
          className="w-11 h-11 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 cursor-pointer"
          aria-label={`Delete ${lead.name}`}
          title="Delete Lead"
        >
          <Trash2 size={18} />
        </button>
      </div>

    </div>
  );
});

LeadCard.displayName = 'LeadCard';

export default LeadCard;
export { LeadCard };
