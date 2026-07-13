import React, { useState, useMemo, useCallback } from 'react';
import { Plus, LayoutGrid, List as ListIcon, X } from 'lucide-react';
import { Toaster } from 'react-hot-toast';
import LeadTable from '../components/leads/LeadTable';
import LeadCard from '../components/leads/LeadCard';
import LeadForm from '../components/leads/LeadForm';
import SearchBar from '../components/common/SearchBar';
import FilterBar from '../components/common/FilterBar';
import EmptyState from '../components/common/EmptyState';

import { useLeads } from '../context/LeadContext';

/**
 * Main Leads Page Component
 * Handles the full CRUD system for leads, along with searching and filtering.
 * Aligned with responsive constraints and optimized using useCallback and memoized child list bindings.
 * 
 * @returns {JSX.Element}
 */
const Leads = () => {
  // Global Leads State from Context
  const { leads, addLead, updateLead, deleteLead } = useLeads();

  // Local UI State
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'grid' (Table is forced on desktop, grid on mobile, toggleable on tablet)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null); // null means 'create' mode
  
  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  // Derived filtered leads
  const filteredLeads = useMemo(() => {
    return leads
      .filter(lead => activeFilter === 'All' || lead.status === activeFilter)
      .filter(lead => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return (
          lead.name.toLowerCase().includes(query) ||
          lead.company.toLowerCase().includes(query) ||
          lead.email.toLowerCase().includes(query)
        );
      });
  }, [leads, activeFilter, searchQuery]);

  /**
   * Clears all filters and search queries
   */
  const handleClearFilters = useCallback(() => {
    setSearchQuery('');
    setActiveFilter('All');
  }, []);

  /**
   * Opens the modal to create a new lead
   */
  const handleAddClick = useCallback(() => {
    setSelectedLead(null);
    setIsModalOpen(true);
  }, []);

  /**
   * Opens the modal to edit an existing lead
   */
  const handleEditClick = useCallback((lead) => {
    setSelectedLead(lead);
    setIsModalOpen(true);
  }, []);

  /**
   * Deletes a lead by ID with confirmation
   */
  const handleDeleteClick = useCallback((id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      deleteLead(id);
    }
  }, [deleteLead]);

  /**
   * Handles form submission (both Create and Update)
   */
  const handleFormSubmit = useCallback((formData) => {
    if (selectedLead) {
      // Update existing
      updateLead(selectedLead.id || selectedLead._id, formData);
    } else {
      // Create new
      addLead(formData);
    }
    setIsModalOpen(false);
  }, [selectedLead, updateLead, addLead]);

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-full p-2 md:p-6 transition-colors duration-200 relative pb-24 sm:pb-6">
      <Toaster position="top-right" />

      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white transition-colors duration-200">Lead Management</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors duration-200">Track and manage your potential customers.</p>
        </div>

        <div className="flex items-center space-x-3">
          
          {/* View Toggle - Visible ONLY on tablet viewport sizes (hidden on mobile and desktop) */}
          <div className="hidden sm:flex lg:hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-1 shadow-sm transition-colors">
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-all min-h-[38px] min-w-[38px] flex items-center justify-center ${
                viewMode === 'table' 
                  ? 'bg-slate-100 dark:bg-slate-700 text-slate-850 dark:text-white font-medium' 
                  : 'text-slate-400 hover:text-slate-650 dark:text-slate-500 dark:hover:text-slate-300'
              }`}
              aria-label="Table View"
            >
              <ListIcon size={18} />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-all min-h-[38px] min-w-[38px] flex items-center justify-center ${
                viewMode === 'grid' 
                  ? 'bg-slate-100 dark:bg-slate-700 text-slate-850 dark:text-white font-medium' 
                  : 'text-slate-400 hover:text-slate-650 dark:text-slate-500 dark:hover:text-slate-300'
              }`}
              aria-label="Grid View"
            >
              <LayoutGrid size={18} />
            </button>
          </div>

          {/* Add Lead Button */}
          <button
            onClick={handleAddClick}
            className="flex items-center justify-center px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors font-semibold shadow-md shadow-blue-500/20 text-sm min-h-[44px] min-w-[44px]"
          >
            <Plus size={18} className="mr-1.5" />
            Add Lead
          </button>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="mb-6 space-y-4">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <FilterBar activeFilter={activeFilter} onFilterChange={setActiveFilter} leads={leads} />
      </div>

      {/* Content Area - Configured Responsively */}
      {filteredLeads.length === 0 ? (
        <EmptyState 
          hasNoLeadsTotal={leads.length === 0} 
          onClearFilters={handleClearFilters} 
        />
      ) : (
        <>
          {/* 1. Desktop Mode Layout: Always display full columns table */}
          <div className="hidden lg:block">
            <LeadTable leads={filteredLeads} onEdit={handleEditClick} onDelete={handleDeleteClick} />
          </div>

          {/* 2. Tablet Mode Layout: Toggle between Card grid or Table view */}
          <div className="hidden sm:block lg:hidden">
            {viewMode === 'table' ? (
              <LeadTable leads={filteredLeads} onEdit={handleEditClick} onDelete={handleDeleteClick} />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredLeads.map(lead => (
                  <LeadCard key={lead.id || lead._id} lead={lead} onEdit={handleEditClick} onDelete={handleDeleteClick} />
                ))}
              </div>
            )}
          </div>

          {/* 3. Mobile Mode Layout: Always display simple stacked Cards grid */}
          <div className="block sm:hidden">
            <div className="grid grid-cols-1 gap-4">
              {filteredLeads.map(lead => (
                <LeadCard key={lead.id || lead._id} lead={lead} onEdit={handleEditClick} onDelete={handleDeleteClick} />
              ))}
            </div>
          </div>
        </>
      )}

      {/* Modal Dialog for Lead Addition/Editing */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
          
          {/* Responsive Modal wrapper (Full screen on mobile, small overlay popup on tablet+) */}
          <div className="bg-white dark:bg-slate-800 w-full h-full sm:h-auto sm:max-h-[90vh] sm:max-w-lg rounded-none sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col transition-all duration-300">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 dark:border-slate-700">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                {selectedLead ? 'Edit Lead' : 'Add New Lead'}
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 dark:text-slate-500 hover:text-slate-650 dark:hover:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-700 p-2 rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1">
              <LeadForm 
                initialData={selectedLead} 
                onSubmit={handleFormSubmit} 
                onCancel={() => setIsModalOpen(false)} 
              />
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default Leads;
export { Leads };
