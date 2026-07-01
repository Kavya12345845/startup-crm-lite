import React from 'react';
import { Mail, Phone, Edit2, Trash2, Building2 } from 'lucide-react';
import StatusBadge from './StatusBadge';

/**
 * @typedef {Object} Lead
 * @property {string} id
 * @property {string} name
 * @property {string} company
 * @property {string} email
 * @property {string} phone
 * @property {string} status
 * @property {string} source
 * @property {string} dateAdded
 */

/**
 * @typedef {Object} LeadCardProps
 * @property {Lead} lead - The lead data to display
 * @property {function(Lead): void} onEdit - Callback when edit button is clicked
 * @property {function(string): void} onDelete - Callback when delete button is clicked
 */

/**
 * Renders a single lead as a card for mobile/grid view.
 * 
 * @param {LeadCardProps} props
 * @returns {JSX.Element}
 */
const LeadCard = ({ lead, onEdit, onDelete }) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm p-5 flex flex-col h-full hover:shadow-md transition-all duration-200">
      {/* Card Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white">{lead.name}</h3>
          <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mt-1">
            <Building2 size={14} className="mr-1.5" />
            {lead.company}
          </div>
        </div>
        <StatusBadge status={lead.status} />
      </div>

      {/* Card Body (Contact Info) */}
      <div className="flex-1 space-y-2 mb-6">
        <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
          <Mail size={16} className="mr-2 text-slate-400 dark:text-slate-500" />
          <a href={`mailto:${lead.email}`} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{lead.email}</a>
        </div>
        {lead.phone && (
          <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
            <Phone size={16} className="mr-2 text-slate-400 dark:text-slate-500" />
            <a href={`tel:${lead.phone}`} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{lead.phone}</a>
          </div>
        )}
      </div>

      {/* Card Footer (Actions) */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-end space-x-2 mt-auto transition-colors duration-200">
        <button
          onClick={() => onEdit(lead)}
          className="p-2 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label={`Edit ${lead.name}`}
          title="Edit Lead"
        >
          <Edit2 size={18} />
        </button>
        <button
          onClick={() => onDelete(lead.id)}
          className="p-2 text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
          aria-label={`Delete ${lead.name}`}
          title="Delete Lead"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default LeadCard;
