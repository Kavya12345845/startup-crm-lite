import Lead from '../models/Lead.js';
import { successResponse, errorResponse, paginatedResponse } from '../utils/apiResponse.js';

/**
 * Helper to update stage dates based on status transitions.
 * Mutates data object with current timestamp for the matching stage.
 *
 * @param {Object} data - Update or create data object
 * @param {string} status - New status string
 */
const updateStageTimestamps = (data, status) => {
  const now = new Date();
  if (status === 'Contacted' && !data.contactedAt) {
    data.contactedAt = now;
  } else if (status === 'Meeting Scheduled' && !data.meetingAt) {
    data.contactedAt = data.contactedAt || now;
    data.meetingAt = now;
  } else if (status === 'Proposal Sent' && !data.proposalAt) {
    data.contactedAt = data.contactedAt || now;
    data.meetingAt = data.meetingAt || now;
    data.proposalAt = now;
  } else if (status === 'Won' && !data.wonAt) {
    data.contactedAt = data.contactedAt || now;
    data.meetingAt = data.meetingAt || now;
    data.proposalAt = data.proposalAt || now;
    data.wonAt = now;
  }
};

/**
 * Get all leads for the logged-in user with full support for pagination,
 * sorting, text search, status/source filtering, and date range filtering.
 *
 * Route: GET /api/leads
 * Access: Protected
 *
 * Query Parameters:
 *   @param {number} page - Page number (default: 1)
 *   @param {number} limit - Items per page (default: 20)
 *   @param {string} sortBy - Sort field (default: 'createdAt')
 *   @param {string} sortOrder - 'asc' or 'desc' (default: 'desc')
 *   @param {string} status - Filter by pipeline status
 *   @param {string} source - Filter by lead source
 *   @param {string} search - Case-insensitive text search on name, company, email
 *   @param {string} dateFrom - ISO date string — filter leads created on/after this date
 *   @param {string} dateTo - ISO date string — filter leads created on/before this date
 *
 * Returns pagination object: { total, page, limit, pages, hasNext, hasPrev }
 */
export const getLeads = async (req, res, next) => {
  try {
    const {
      status,
      source,
      search,
      dateFrom,
      dateTo,
      page = 1,
      limit = 20,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = req.query;

    // Always scope query to the authenticated user (owner isolation)
    const filter = { owner: req.user._id };

    // Filter by pipeline status (skip if 'All')
    if (status && status !== 'All') {
      filter.status = status;
    }

    // Filter by lead source
    if (source && source !== 'All') {
      filter.source = source;
    }

    // Case-insensitive text search across name, company, and email
    if (search && search.trim()) {
      const searchRegex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { name: searchRegex },
        { company: searchRegex },
        { email: searchRegex },
      ];
    }

    // Date range filtering on createdAt
    if (dateFrom || dateTo) {
      filter.createdAt = {};
      if (dateFrom) filter.createdAt.$gte = new Date(dateFrom);
      if (dateTo) {
        // Include the entire dateTo day by setting time to end-of-day
        const toDate = new Date(dateTo);
        toDate.setHours(23, 59, 59, 999);
        filter.createdAt.$lte = toDate;
      }
    }

    // Pagination calculations
    const parsedPage = Math.max(1, parseInt(page, 10) || 1);
    const parsedLimit = Math.min(100, Math.max(1, parseInt(limit, 10) || 20));
    const skip = (parsedPage - 1) * parsedLimit;

    // Sort configuration
    const allowedSortFields = ['createdAt', 'name', 'company', 'status', 'value', 'source'];
    const safeSortBy = allowedSortFields.includes(sortBy) ? sortBy : 'createdAt';
    const sort = { [safeSortBy]: sortOrder === 'asc' ? 1 : -1 };

    // Execute query and count in parallel for performance
    const [leads, total] = await Promise.all([
      Lead.find(filter).sort(sort).skip(skip).limit(parsedLimit).lean(),
      Lead.countDocuments(filter),
    ]);

    return paginatedResponse(res, leads, total, parsedPage, parsedLimit);
  } catch (error) {
    next(error);
  }
};

/**
 * Quick autocomplete search — returns lightweight lead records matching a query string.
 *
 * Route: GET /api/leads/search?q=ali&limit=5
 * Access: Protected
 *
 * Query Parameters:
 *   @param {string} q - Search string (min 1 character)
 *   @param {number} limit - Max results (default: 5, max: 10)
 *
 * Returns: Array of { _id, name, company, email, status }
 */
export const searchLeads = async (req, res, next) => {
  try {
    const { q = '', limit = 5 } = req.query;

    if (!q.trim()) {
      return successResponse(res, [], 'No query provided', 200);
    }

    const searchRegex = new RegExp(q.trim(), 'i');
    const parsedLimit = Math.min(10, Math.max(1, parseInt(limit, 10) || 5));

    const leads = await Lead.find({
      owner: req.user._id,
      $or: [
        { name: searchRegex },
        { company: searchRegex },
        { email: searchRegex },
      ],
    })
      .select('_id name company email status')
      .limit(parsedLimit)
      .lean();

    return successResponse(res, leads, 'Search results', 200);
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new lead owned by the authenticated user.
 *
 * Route: POST /api/leads
 * Access: Protected
 */
export const createLead = async (req, res, next) => {
  try {
    const leadData = { ...req.body };

    // Enforce owner field from JWT token (cannot be spoofed from body)
    leadData.owner = req.user._id;

    // Initialise pipeline timestamps based on initial status
    updateStageTimestamps(leadData, leadData.status);

    const lead = await Lead.create(leadData);
    return successResponse(res, lead, 'Lead created successfully', 201);
  } catch (error) {
    next(error);
  }
};

/**
 * Get a single lead by its MongoDB _id.
 *
 * Route: GET /api/leads/:id
 * Access: Protected
 */
export const getLeadById = async (req, res, next) => {
  try {
    const lead = await Lead.findOne({ _id: req.params.id, owner: req.user._id }).lean();

    if (!lead) {
      return errorResponse(res, 'Lead not found', 404);
    }

    return successResponse(res, lead, 'Lead retrieved successfully', 200);
  } catch (error) {
    next(error);
  }
};

/**
 * Fully update a lead by replacing its fields.
 *
 * Route: PUT /api/leads/:id
 * Access: Protected
 */
export const updateLead = async (req, res, next) => {
  try {
    const lead = await Lead.findOne({ _id: req.params.id, owner: req.user._id });

    if (!lead) {
      return errorResponse(res, 'Lead not found', 404);
    }

    const updateData = { ...req.body };
    delete updateData.owner; // Prevent owner reassignment

    // Update pipeline timestamps on status change
    if (updateData.status && updateData.status !== lead.status) {
      updateStageTimestamps(updateData, updateData.status);
    }

    const updatedLead = await Lead.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    return successResponse(res, updatedLead, 'Lead updated successfully', 200);
  } catch (error) {
    next(error);
  }
};

/**
 * Update only the pipeline status of a lead.
 *
 * Route: PATCH /api/leads/:id/status
 * Access: Protected
 */
export const updateLeadStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    const lead = await Lead.findOne({ _id: req.params.id, owner: req.user._id });
    if (!lead) {
      return errorResponse(res, 'Lead not found', 404);
    }

    const updateData = { status };
    updateStageTimestamps(updateData, status);

    const updatedLead = await Lead.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    return successResponse(res, updatedLead, 'Lead status updated successfully', 200);
  } catch (error) {
    next(error);
  }
};

/**
 * Permanently delete a lead by its _id.
 *
 * Route: DELETE /api/leads/:id
 * Access: Protected
 */
export const deleteLead = async (req, res, next) => {
  try {
    const lead = await Lead.findOne({ _id: req.params.id, owner: req.user._id });

    if (!lead) {
      return errorResponse(res, 'Lead not found', 404);
    }

    await lead.deleteOne();
    return successResponse(res, null, 'Lead deleted successfully', 200);
  } catch (error) {
    next(error);
  }
};

/**
 * Get comprehensive KPI analytics for the authenticated user in a single database query.
 * Uses $facet to run multiple sub-aggregations in parallel within one round-trip.
 *
 * Route: GET /api/leads/stats/summary
 * Access: Protected
 *
 * Returns:
 *   - totalLeads: number
 *   - statusBreakdown: { New: 5, Contacted: 3, Won: 10, Lost: 2, ... }
 *   - sourceBreakdown: { Website: 8, LinkedIn: 5, ... }
 *   - conversionRate: number (%, rounded to 1 decimal, 0 if no leads)
 *   - lostRate: number (%, rounded to 1 decimal)
 *   - growthRate: number (% change this vs last month, 0 if no history)
 *   - thisMonthLeads: number
 *   - lastMonthLeads: number
 *   - wonRevenue: number
 *   - pipelineValue: number (value of active, non-Won/Lost deals)
 *   - activeDeals: number
 */
export const getLeadStats = async (req, res, next) => {
  try {
    const ownerId = req.user._id;

    const now = new Date();
    const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59, 999);

    // Single aggregation using $facet to run all analytics in one database round-trip
    const [result] = await Lead.aggregate([
      { $match: { owner: ownerId } },
      {
        $facet: {
          // Count per status
          statusBreakdown: [
            { $group: { _id: '$status', count: { $sum: 1 }, valueSum: { $sum: '$value' } } },
          ],
          // Count per source
          sourceBreakdown: [
            { $group: { _id: '$source', count: { $sum: 1 } } },
          ],
          // Leads created this calendar month
          thisMonth: [
            { $match: { createdAt: { $gte: startOfThisMonth } } },
            { $count: 'count' },
          ],
          // Leads created last calendar month
          lastMonth: [
            { $match: { createdAt: { $gte: startOfLastMonth, $lte: endOfLastMonth } } },
            { $count: 'count' },
          ],
          // Total count
          total: [
            { $count: 'count' },
          ],
        },
      },
    ]);

    // Process status breakdown
    const STATUS_DEFAULTS = ['New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won', 'Lost'];
    const statusBreakdown = Object.fromEntries(STATUS_DEFAULTS.map(s => [s, 0]));
    const statusValueMap = {};

    let wonLeads = 0;
    let lostLeads = 0;
    let wonRevenue = 0;
    let pipelineValue = 0;

    for (const item of result.statusBreakdown) {
      statusBreakdown[item._id] = item.count;
      statusValueMap[item._id] = item.valueSum;
      if (item._id === 'Won') {
        wonLeads = item.count;
        wonRevenue = item.valueSum;
      } else if (item._id === 'Lost') {
        lostLeads = item.count;
      } else {
        pipelineValue += item.valueSum;
      }
    }

    // Process source breakdown
    const sourceBreakdown = {};
    for (const item of result.sourceBreakdown) {
      sourceBreakdown[item._id] = item.count;
    }

    const totalLeads = result.total[0]?.count || 0;
    const thisMonthLeads = result.thisMonth[0]?.count || 0;
    const lastMonthLeads = result.lastMonth[0]?.count || 0;
    const activeDeals = totalLeads - wonLeads - lostLeads;

    // Safe division — avoid divide-by-zero
    const conversionRate = totalLeads > 0
      ? parseFloat(((wonLeads / totalLeads) * 100).toFixed(1))
      : 0;

    const lostRate = totalLeads > 0
      ? parseFloat(((lostLeads / totalLeads) * 100).toFixed(1))
      : 0;

    const growthRate = lastMonthLeads > 0
      ? parseFloat((((thisMonthLeads - lastMonthLeads) / lastMonthLeads) * 100).toFixed(1))
      : thisMonthLeads > 0 ? 100 : 0;

    return successResponse(res, {
      totalLeads,
      activeDeals,
      wonLeads,
      lostLeads,
      wonRevenue,
      pipelineValue,
      conversionRate,
      lostRate,
      thisMonthLeads,
      lastMonthLeads,
      growthRate,
      statusBreakdown,
      sourceBreakdown,
    }, 'Lead statistics retrieved successfully', 200);
  } catch (error) {
    next(error);
  }
};

/**
 * Get monthly lead registration and revenue stats for the last 6 months.
 * Months with zero leads are included to prevent chart gaps.
 *
 * Route: GET /api/leads/stats/monthly
 * Access: Protected
 *
 * Returns: Array of 6 months (oldest → newest):
 *   { name: 'Jan 2025', leads: 12, won: 4, lost: 2, revenue: 85000, conversionRate: 33.3 }
 */
export const getMonthlyStats = async (req, res, next) => {
  try {
    const ownerId = req.user._id;

    const now = new Date();
    const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

    const stats = await Lead.aggregate([
      {
        $match: {
          owner: ownerId,
          createdAt: { $gte: sixMonthsAgo },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          leads: { $sum: 1 },
          won: {
            $sum: { $cond: [{ $eq: ['$status', 'Won'] }, 1, 0] },
          },
          lost: {
            $sum: { $cond: [{ $eq: ['$status', 'Lost'] }, 1, 0] },
          },
          revenue: {
            $sum: { $cond: [{ $eq: ['$status', 'Won'] }, '$value', 0] },
          },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    // Build the 6-month array, filling missing months with zeros
    const formattedStats = [];
    for (let i = 5; i >= 0; i--) {
      const targetDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const year = targetDate.getFullYear();
      const month = targetDate.getMonth() + 1; // MongoDB months are 1-indexed

      const match = stats.find(item => item._id.year === year && item._id.month === month);

      const totalLeads = match ? match.leads : 0;
      const wonLeads = match ? match.won : 0;
      const conversionRate = totalLeads > 0
        ? parseFloat(((wonLeads / totalLeads) * 100).toFixed(1))
        : 0;

      formattedStats.push({
        name: `${MONTH_NAMES[targetDate.getMonth()]} ${year}`,
        leads: totalLeads,
        won: wonLeads,
        lost: match ? match.lost : 0,
        revenue: match ? match.revenue : 0,
        conversionRate,
      });
    }

    return successResponse(res, formattedStats, 'Monthly statistics retrieved successfully', 200);
  } catch (error) {
    next(error);
  }
};
