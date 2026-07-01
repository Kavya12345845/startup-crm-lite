import React, { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { sampleLeads } from '../data/sampleLeads';

/**
 * @typedef {Object} Lead
 * @property {string} id - Unique identifier for the lead
 * @property {string} name - Full name of the lead
 * @property {string} company - Company the lead works for
 * @property {string} email - Email address
 * @property {string} phone - Phone number
 * @property {'New' | 'Contacted' | 'Meeting Scheduled' | 'Proposal Sent' | 'Won' | 'Lost'} status - Current pipeline status
 * @property {'Website' | 'Referral' | 'LinkedIn' | 'Cold Call' | 'Email Campaign' | 'Other'} source - How the lead was acquired
 * @property {string} createdAt - ISO date string of when the lead was created
 */

/**
 * @typedef {Object} LeadContextType
 * @property {Lead[]} leads - Array of all leads
 * @property {function(Omit<Lead, 'id' | 'createdAt'>): void} addLead - Adds a new lead
 * @property {function(string, Partial<Lead>): void} updateLead - Updates an existing lead by ID
 * @property {function(string): void} deleteLead - Deletes a lead by ID
 * @property {function(string): Lead | undefined} getLeadById - Retrieves a specific lead
 */

export const LeadContext = createContext(null);

/**
 * LeadProvider component that wraps the application to provide global lead state.
 * Uses useLocalStorage hook to persist leads automatically.
 * 
 * @param {{ children: React.ReactNode }} props 
 * @returns {JSX.Element}
 */
export const LeadProvider = ({ children }) => {
  // Use our custom hook to automatically sync state with localStorage
  const [leads, setLeads] = useLocalStorage('startup-crm-leads', sampleLeads);

  /**
   * Adds a new lead to the state with auto-generated ID and timestamp.
   * 
   * @param {Omit<Lead, 'id' | 'createdAt'>} leadData 
   */
  const addLead = (leadData) => {
    const newLead = {
      ...leadData,
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setLeads(prev => [newLead, ...prev]);
  };

  /**
   * Updates an existing lead's data.
   * 
   * @param {string} id - The ID of the lead to update
   * @param {Partial<Lead>} updatedData - The properties to update
   */
  const updateLead = (id, updatedData) => {
    setLeads(prev => prev.map(lead => 
      lead.id === id ? { ...lead, ...updatedData } : lead
    ));
  };

  /**
   * Deletes a lead from the state.
   * 
   * @param {string} id - The ID of the lead to delete
   */
  const deleteLead = (id) => {
    setLeads(prev => prev.filter(lead => lead.id !== id));
  };

  /**
   * Retrieves a specific lead by ID.
   * 
   * @param {string} id 
   * @returns {Lead | undefined}
   */
  const getLeadById = (id) => {
    return leads.find(lead => lead.id === id);
  };

  const value = {
    leads,
    addLead,
    updateLead,
    deleteLead,
    getLeadById
  };

  return (
    <LeadContext.Provider value={value}>
      {children}
    </LeadContext.Provider>
  );
};

/**
 * Custom hook to consume the LeadContext.
 * Throws a descriptive error if used outside of a LeadProvider.
 * 
 * @returns {LeadContextType}
 */
export const useLeads = () => {
  const context = useContext(LeadContext);
  if (context === null) {
    throw new Error('useLeads must be used within a LeadProvider');
  }
  return context;
};
