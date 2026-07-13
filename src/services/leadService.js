import api from './api';

/**
 * Lead service functions connecting the React UI to backend CRUD and aggregation endpoints.
 */
const leadService = {
  /**
   * Retrieves a paginated list of leads with optional search, sorting, and status filters.
   * 
   * @param {Object} [params] - Query parameters ({ status, search, page, limit, sortBy, sortOrder })
   * @returns {Promise<Object>} Backend response data containing leads array and pagination info
   */
  getLeads: async (params) => {
    const response = await api.get('/leads', { params });
    return response.data;
  },

  /**
   * Creates a new lead in the database.
   * 
   * @param {Object} leadData - Lead fields to create
   * @returns {Promise<Object>} Backend response data containing the new Lead object
   */
  createLead: async (leadData) => {
    const response = await api.post('/leads', leadData);
    return response.data;
  },

  /**
   * Updates an existing lead's fields by ID.
   * 
   * @param {string} id - Lead model identifier
   * @param {Object} leadData - Lead fields to update
   * @returns {Promise<Object>} Backend response data containing the updated Lead object
   */
  updateLead: async (id, leadData) => {
    const response = await api.put(`/leads/${id}`, leadData);
    return response.data;
  },

  /**
   * Patch only the status of a specific lead by ID.
   * 
   * @param {string} id - Lead model identifier
   * @param {string} status - New pipeline status string
   * @returns {Promise<Object>} Backend response data containing the updated Lead object
   */
  updateLeadStatus: async (id, status) => {
    const response = await api.patch(`/leads/${id}/status`, { status });
    return response.data;
  },

  /**
   * Deletes a lead permanently.
   * 
   * @param {string} id - Lead model identifier
   * @returns {Promise<Object>} Backend response data containing deletion status success message
   */
  deleteLead: async (id) => {
    const response = await api.delete(`/leads/${id}`);
    return response.data;
  },

  /**
   * Fetches pipeline metrics, conversion rates, and KPI summaries.
   * 
   * @returns {Promise<Object>} Backend response containing aggregated statistics summary
   */
  getLeadStats: async () => {
    const response = await api.get('/leads/stats/summary');
    return response.data;
  },

  /**
   * Fetches monthly lead growth counts and won revenues over the last 6 months.
   * 
   * @returns {Promise<Object>} Backend response containing array of monthly statistics
   */
  getMonthlyStats: async () => {
    const response = await api.get('/leads/stats/monthly');
    return response.data;
  },
};

export default leadService;
export { leadService };
