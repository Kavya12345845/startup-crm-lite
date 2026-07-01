import React, { useState, useMemo } from 'react';
import { Plus, LayoutGrid, List as ListIcon, X } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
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
 * 
 * @returns {JSX.Element}
 */
const Leads = () => {
  // Global Leads State from Context
  const { leads, addLead, updateLead, deleteLead } = useLeads();

  // Local UI State
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'grid'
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
  const handleClearFilters = () => {
    setSearchQuery('');
    setActiveFilter('All');
  };

  /**
   * Opens the modal to create a new lead
   */
  const handleAddClick = () => {
    setSelectedLead(null);
    setIsModalOpen(true);
  };

  /**
   * Opens the modal to edit an existing lead
   * @param {Object} lead 
   */
  const handleEditClick = (lead) => {
    setSelectedLead(lead);
    setIsModalOpen(true);
  };

  /**
   * Deletes a lead by ID with confirmation
   * @param {string} id 
   */
  const handleDeleteClick = (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      deleteLead(id);
      toast.error('Lead deleted successfully', { icon: '🗑️' });
    }
  };

  /**
   * Handles form submission (both Create and Update)
   * @param {Object} formData 
   */
  const handleFormSubmit = (formData) => {
    if (selectedLead) {
      // Update existing
      updateLead(selectedLead.id, formData);
      toast.success('Lead updated successfully');
    } else {
      // Create new (addLead handles id and createdAt generation internally)
      addLead(formData);
      toast.success('Lead created successfully');
    }
    setIsModalOpen(false);
  };

  return (
    <div className="bg-slate-50 min-h-full p-2 md:p-6 relative">
      <Toaster position="top-right" />

      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Lead Management</h1>
          <p className="text-slate-500 mt-1">Track and manage your potential customers.</p>
        </div>

        <div className="flex items-center space-x-3">
          {/* View Toggle */}
          <div className="flex bg-white border border-slate-200 rounded-lg p-1">
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-md transition-colors ${viewMode === 'table' ? 'bg-slate-100 text-slate-800' : 'text-slate-400 hover:text-slate-600'}`}
              aria-label="Table View"
            >
              <ListIcon size={18} />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-slate-100 text-slate-800' : 'text-slate-400 hover:text-slate-600'}`}
              aria-label="Grid View"
            >
              <LayoutGrid size={18} />
            </button>
          </div>

          {/* Add Lead Button */}
          <button
            onClick={handleAddClick}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm"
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

      {/* Content Area */}
      {filteredLeads.length === 0 ? (
        <EmptyState 
          hasNoLeadsTotal={leads.length === 0} 
          onClearFilters={handleClearFilters} 
        />
      ) : (
        <>
          {viewMode === 'table' ? (
            <div className="hidden sm:block">
              {/* Table view is best for larger screens */}
              <LeadTable leads={filteredLeads} onEdit={handleEditClick} onDelete={handleDeleteClick} />
            </div>
          ) : null}

          {/* Grid view (Also used as fallback for mobile in table mode) */}
          <div className={`${viewMode === 'table' ? 'sm:hidden' : ''} grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4`}>
            {filteredLeads.map(lead => (
              <LeadCard key={lead.id} lead={lead} onEdit={handleEditClick} onDelete={handleDeleteClick} />
            ))}
          </div>
        </>
      )}

      {/* Modal Backdrop and Content */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-800">
                {selectedLead ? 'Edit Lead' : 'Add New Lead'}
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-2 rounded-full transition-colors"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto">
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
