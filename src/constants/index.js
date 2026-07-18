/**
 * Pipeline status options for leads.
 */
export const LEAD_STATUSES = [
  'New',
  'Contacted',
  'Meeting Scheduled',
  'Proposal Sent',
  'Won',
  'Lost',
];

/**
 * Acquisition channels for leads.
 */
export const LEAD_SOURCES = [
  'Website',
  'Referral',
  'LinkedIn',
  'Cold Call',
  'Email Campaign',
  'Other',
];

/**
 * Filter statuses including 'All' option.
 */
export const FILTER_STATUSES = ['All', ...LEAD_STATUSES];
