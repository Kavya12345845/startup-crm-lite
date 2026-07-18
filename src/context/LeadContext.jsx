import React, { createContext, useContext, useState, useEffect } from 'react';
import leadService from '../services/leadService';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';

const LeadContext = createContext(null);

/**
 * LeadProvider component that wraps the application to manage Leads state.
 * Refactored from Local Storage syncing to consume endpoints on the Express API.
 * 
 * @param {{ children: React.ReactNode }} props
 * @returns {JSX.Element}
 */
export const LeadProvider = ({ children }) => {
  const [leads, setLeads] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 20, pages: 1 });
  
  const { isAuthenticated } = useAuth();

  /**
   * Fetches leads from the backend API.
   * If limit is not specified, fetches up to 1000 to keep local charts/filtering operational.
   * 
   * @param {Object} [params] - Filtering/sorting/pagination parameters
   */
  const fetchLeads = async (params = {}) => {
    setIsLoading(true);
    try {
      const fetchParams = { limit: 1000, ...params };
      const response = await leadService.getLeads(fetchParams);
      // response contains { success: true, data: Lead[], pagination: Object }
      if (response.success && response.data) {
        setLeads(response.data);
        setPagination(response.pagination);
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to fetch leads';
      console.error('[LeadContext] fetchLeads error:', error);
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  // Re-fetch leads automatically when user log in state changes
  useEffect(() => {
    if (isAuthenticated) {
      fetchLeads();
    } else {
      setLeads([]);
      setPagination({ total: 0, page: 1, limit: 20, pages: 1 });
    }
  }, [isAuthenticated]);

  /**
   * Creates a new lead on the backend and prepends it to local state.
   * 
   * @param {Object} leadData - Fields representing the new lead
   */
  const addLead = async (leadData) => {
    setIsLoading(true);
    try {
      const response = await leadService.createLead(leadData);
      if (response.success && response.data) {
        setLeads(prev => [response.data, ...prev]);
        toast.success('Lead created successfully');
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to create lead';
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Updates an existing lead on the backend and reflects changes in local state.
   * 
   * @param {string} id - Lead model identifier
   * @param {Object} updatedData - Partial properties to update
   */
  const updateLead = async (id, updatedData) => {
    setIsLoading(true);
    try {
      const response = await leadService.updateLead(id, updatedData);
      if (response.success && response.data) {
        setLeads(prev => prev.map(lead => 
          lead.id === id ? response.data : lead
        ));
        toast.success('Lead updated successfully');
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to update lead';
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Removes a lead from the backend and filters it out of local state.
   * 
   * @param {string} id - Lead model identifier
   */
  const deleteLead = async (id) => {
    setIsLoading(true);
    try {
      const response = await leadService.deleteLead(id);
      if (response.success) {
        setLeads(prev => prev.filter(lead => lead.id !== id));
        toast.error('Lead deleted successfully', { icon: '🗑️' });
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to delete lead';
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Finds a lead in local state by its ID.
   * 
   * @param {string} id
   * @returns {Object|undefined}
   */
  const getLeadById = (id) => {
    return leads.find(lead => lead.id === id || lead._id === id);
  };

  const value = {
    leads,
    isLoading,
    pagination,
    fetchLeads,
    addLead,
    updateLead,
    deleteLead,
    getLeadById,
  };

  return (
    <LeadContext.Provider value={value}>
      {children}
    </LeadContext.Provider>
  );
};

/**
 * Custom hook to consume the LeadContext.
 */
export const useLeads = () => {
  const context = useContext(LeadContext);
  if (context === null) {
    throw new Error('useLeads must be used within a LeadProvider');
  }
  return context;
};

export default LeadContext;
