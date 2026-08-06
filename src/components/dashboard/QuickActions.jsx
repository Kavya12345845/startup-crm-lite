import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, List, Download } from 'lucide-react';
import { useLeads } from '../../context/LeadContext';
import toast from 'react-hot-toast';

/**
 * Renders quick action buttons for common dashboard tasks.
 * 
 * @param {{ onAddLead?: () => void }} props
 * @returns {JSX.Element}
 */
const QuickActions = ({ onAddLead }) => {
  const navigate = useNavigate();
  const { leads } = useLeads();

  /**
   * Export all leads as a downloadable CSV file
   */
  const handleExportCSV = () => {
    if (!leads || leads.length === 0) {
      toast.error('No leads available to export');
      return;
    }

    try {
      const headers = ['Name', 'Company', 'Email', 'Phone', 'Status', 'Source', 'Value (INR)', 'Created At'];
      const rows = leads.map(l => [
        `"${(l.name || '').replace(/"/g, '""')}"`,
        `"${(l.company || '').replace(/"/g, '""')}"`,
        `"${(l.email || '').replace(/"/g, '""')}"`,
        `"${(l.phone || '').replace(/"/g, '""')}"`,
        `"${(l.status || '').replace(/"/g, '""')}"`,
        `"${(l.source || '').replace(/"/g, '""')}"`,
        l.value || 0,
        `"${new Date(l.createdAt || Date.now()).toLocaleDateString()}"`
      ]);

      const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `leads_export_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast.success('Leads data exported to CSV!');
    } catch (err) {
      console.error('CSV Export Error:', err);
      toast.error('Failed to export leads data');
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col h-full transition-colors duration-200">
      <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Quick Actions</h3>
      
      <div className="space-y-3 flex-1 flex flex-col justify-center">
        <button 
          onClick={onAddLead}
          className="w-full flex items-center justify-center px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200 cursor-pointer shadow-sm active:scale-98"
          type="button"
        >
          <PlusCircle size={18} className="mr-2" />
          Add New Lead
        </button>
        
        <button 
          onClick={() => navigate('/leads')}
          className="w-full flex items-center justify-center px-4 py-2.5 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600 font-medium rounded-lg transition-colors duration-200 cursor-pointer active:scale-98"
          type="button"
        >
          <List size={18} className="mr-2" />
          View All Leads
        </button>
        
        <button 
          onClick={handleExportCSV}
          className="w-full flex items-center justify-center px-4 py-2.5 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600 font-medium rounded-lg transition-colors duration-200 cursor-pointer active:scale-98"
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

