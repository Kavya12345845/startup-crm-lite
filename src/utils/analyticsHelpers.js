/**
 * Pure analytics helper functions.
 * All functions are memoization-friendly with defensive null handling.
 */

import { STATUS_COLORS, SOURCE_COLORS } from '../constants/analyticsColors';

// ─── Internal helpers ────────────────────────────────────────────────────────

/** Normalize status label for chart keys */
const normalizeStatus = (status) => {
  const map = {
    'Meeting Scheduled': 'Meeting',
    'Proposal Sent': 'Proposal',
  };
  return map[status] || status;
};

/** Return the last N months as [{monthStr, year, monthIndex}] */
const getLastNMonths = (n = 6) => {
  const result = [];
  const now = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    result.push({
      monthStr: d.toLocaleString('default', { month: 'short' }),
      year: d.getFullYear(),
      monthIndex: d.getMonth(),
    });
  }
  return result;
};

/** Filter leads by a date range object { start: Date, end: Date } */
export const filterLeadsByDate = (leads, dateRange) => {
  if (!leads || !dateRange) return leads || [];
  const { start, end } = dateRange;
  return leads.filter((lead) => {
    if (!lead.createdAt) return false;
    const d = new Date(lead.createdAt);
    return d >= start && d <= end;
  });
};

/** Build a date range from a preset string */
export const buildDateRange = (preset) => {
  const now = new Date();
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);

  let start = new Date(now);
  switch (preset) {
    case '7d':
      start.setDate(now.getDate() - 7);
      break;
    case '30d':
      start.setDate(now.getDate() - 30);
      break;
    case '90d':
      start.setDate(now.getDate() - 90);
      break;
    case 'year':
      start = new Date(now.getFullYear(), 0, 1);
      break;
    default:
      start.setDate(now.getDate() - 30);
  }
  start.setHours(0, 0, 0, 0);
  return { start, end };
};

// ─── KPI helpers ─────────────────────────────────────────────────────────────

/**
 * Lead status distribution for pie chart.
 * @param {Array} leads
 * @returns {Array<{name, value, percentage, color}>}
 */
export const getStatusDistribution = (leads) => {
  if (!leads || leads.length === 0) return [];

  const counts = {};
  leads.forEach((lead) => {
    const status = normalizeStatus(lead.status || 'New');
    counts[status] = (counts[status] || 0) + 1;
  });

  const total = leads.length;
  const order = ['New', 'Contacted', 'Meeting', 'Proposal', 'Won', 'Lost'];

  return order
    .filter((s) => counts[s] !== undefined)
    .map((status) => ({
      name: status,
      displayName: status === 'Meeting' ? 'Meeting Scheduled' : status,
      value: counts[status] || 0,
      percentage: total > 0 ? parseFloat(((counts[status] || 0) / total * 100).toFixed(0)) : 0,
      color: STATUS_COLORS[status] || '#94A3B8',
    }));
};

/**
 * Sum of values for all active (non-won, non-lost) leads.
 * @param {Array} leads
 * @returns {number}
 */
export const getPipelineValue = (leads) => {
  if (!leads) return 0;
  const active = ['New', 'Contacted', 'Meeting Scheduled', 'Meeting', 'Proposal Sent', 'Proposal'];
  return leads
    .filter((l) => active.includes(l.status))
    .reduce((sum, l) => sum + (l.value || 0), 0);
};

/**
 * Sum of values for all Won leads.
 * @param {Array} leads
 * @returns {number}
 */
export const getWonRevenue = (leads) => {
  if (!leads) return 0;
  return leads
    .filter((l) => l.status === 'Won')
    .reduce((sum, l) => sum + (l.value || 0), 0);
};

/**
 * Average days from createdAt → wonAt for Won leads.
 * @param {Array} leads
 * @returns {number}
 */
export const getAverageSalesCycle = (leads) => {
  if (!leads) return 0;
  const wonLeads = leads.filter((l) => l.status === 'Won' && l.wonAt && l.createdAt);
  if (wonLeads.length === 0) return 0;
  const totalDays = wonLeads.reduce((sum, l) => {
    const diff = new Date(l.wonAt) - new Date(l.createdAt);
    return sum + Math.round(diff / 86400000);
  }, 0);
  return Math.round(totalDays / wonLeads.length);
};

/**
 * Conversion rate: Won / Total as a percentage.
 * @param {Array} leads
 * @returns {number}
 */
export const getConversionRate = (leads) => {
  if (!leads || leads.length === 0) return 0;
  const won = leads.filter((l) => l.status === 'Won').length;
  return parseFloat(((won / leads.length) * 100).toFixed(0));
};

/**
 * Lost rate: Lost / Total as a percentage.
 * @param {Array} leads
 * @returns {number}
 */
export const getLostRate = (leads) => {
  if (!leads || leads.length === 0) return 0;
  const lost = leads.filter((l) => l.status === 'Lost').length;
  return parseFloat(((lost / leads.length) * 100).toFixed(0));
};

// ─── Chart data helpers ──────────────────────────────────────────────────────

/**
 * Monthly leads count for last 6 months.
 * @param {Array} leads
 * @returns {Array<{name, leads}>}
 */
export const getMonthlyLeads = (leads) => {
  if (!leads) return [];
  const months = getLastNMonths(6);
  const monthMap = {};
  months.forEach((m) => {
    monthMap[`${m.year}-${m.monthIndex}`] = { name: m.monthStr, leads: 0 };
  });
  leads.forEach((lead) => {
    if (!lead.createdAt) return;
    const d = new Date(lead.createdAt);
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    if (monthMap[key]) monthMap[key].leads++;
  });
  return months.map((m) => monthMap[`${m.year}-${m.monthIndex}`]);
};

/**
 * Monthly win rate trend.
 * @param {Array} leads
 * @returns {Array<{name, rate}>}
 */
export const getConversionByMonth = (leads) => {
  if (!leads) return [];
  const months = getLastNMonths(6);
  const monthMap = {};
  months.forEach((m) => {
    monthMap[`${m.year}-${m.monthIndex}`] = { name: m.monthStr, total: 0, won: 0 };
  });
  leads.forEach((lead) => {
    if (!lead.createdAt) return;
    const d = new Date(lead.createdAt);
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    if (monthMap[key]) {
      monthMap[key].total++;
      if (lead.status === 'Won') monthMap[key].won++;
    }
  });
  return months.map((m) => {
    const data = monthMap[`${m.year}-${m.monthIndex}`];
    const rate = data.total > 0 ? parseFloat(((data.won / data.total) * 100).toFixed(0)) : 0;
    return { name: data.name, rate };
  });
};

/**
 * Monthly won revenue for area chart.
 * @param {Array} leads
 * @returns {Array<{name, revenue}>}
 */
export const getRevenueByMonth = (leads) => {
  if (!leads) return [];
  const months = getLastNMonths(6);
  const monthMap = {};
  months.forEach((m) => {
    monthMap[`${m.year}-${m.monthIndex}`] = { name: m.monthStr, revenue: 0 };
  });
  leads.forEach((lead) => {
    if (lead.status !== 'Won' || !lead.wonAt) return;
    const d = new Date(lead.wonAt);
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    if (monthMap[key]) monthMap[key].revenue += lead.value || 0;
  });
  return months.map((m) => monthMap[`${m.year}-${m.monthIndex}`]);
};

/**
 * Lead count by source, sorted descending.
 * @param {Array} leads
 * @returns {Array<{source, count, percentage, color}>}
 */
export const getLeadSourceStats = (leads) => {
  if (!leads || leads.length === 0) return [];
  const counts = {};
  leads.forEach((l) => {
    const src = l.source || 'Other';
    counts[src] = (counts[src] || 0) + 1;
  });
  const total = leads.length;
  return Object.entries(counts)
    .map(([source, count]) => ({
      source,
      count,
      percentage: parseFloat(((count / total) * 100).toFixed(0)),
      color: SOURCE_COLORS[source] || '#64748B',
    }))
    .sort((a, b) => b.count - a.count);
};

/**
 * Funnel stage data with drop-off rates.
 * @param {Array} leads
 * @returns {Array<{stage, count, convRate, dropOff, color}>}
 */
export const getFunnelData = (leads) => {
  if (!leads || leads.length === 0) return [];

  const stageOrder = ['New', 'Contacted', 'Meeting', 'Proposal', 'Won'];
  const statusToStage = {
    New: 'New',
    Contacted: 'Contacted',
    'Meeting Scheduled': 'Meeting',
    Meeting: 'Meeting',
    'Proposal Sent': 'Proposal',
    Proposal: 'Proposal',
    Won: 'Won',
    Lost: 'Won', // Lost leads still passed through some stages
  };

  // Count leads that reached each stage or beyond
  const stageCounts = {};
  stageOrder.forEach((s) => (stageCounts[s] = 0));

  leads.forEach((lead) => {
    const stage = statusToStage[lead.status] || 'New';
    const stageIdx = stageOrder.indexOf(stage);
    // Count this lead in all stages up to and including its current stage
    for (let i = 0; i <= stageIdx; i++) {
      stageCounts[stageOrder[i]]++;
    }
  });

  const total = stageCounts['New'] || 0;

  return stageOrder.map((stage, i) => {
    const count = stageCounts[stage];
    const prevCount = i > 0 ? stageCounts[stageOrder[i - 1]] : count;
    const convRate = total > 0 ? parseFloat(((count / total) * 100).toFixed(0)) : 0;
    const dropOff = prevCount > 0 && i > 0
      ? parseFloat((((prevCount - count) / prevCount) * 100).toFixed(0))
      : 0;
    return {
      stage,
      count,
      convRate,
      dropOff,
      color: STATUS_COLORS[stage] || '#94A3B8',
    };
  });
};

/**
 * Sales velocity: (Opportunities × WinRate × AvgDealSize) / AvgSalesCycle
 * @param {Array} leads
 * @returns {{ velocity: number, opportunities: number, winRate: number, avgDeal: number, avgCycle: number }}
 */
export const getSalesVelocity = (leads) => {
  if (!leads || leads.length === 0) return { velocity: 0, opportunities: 0, winRate: 0, avgDeal: 0, avgCycle: 0 };
  const opportunities = leads.filter((l) => !['Lost'].includes(l.status)).length;
  const wonLeads = leads.filter((l) => l.status === 'Won');
  const winRate = leads.length > 0 ? wonLeads.length / leads.length : 0;
  const avgDeal = wonLeads.length > 0
    ? wonLeads.reduce((s, l) => s + (l.value || 0), 0) / wonLeads.length
    : 0;
  const avgCycle = getAverageSalesCycle(leads) || 30;
  const velocity = avgCycle > 0 ? Math.round((opportunities * winRate * avgDeal) / avgCycle) : 0;
  return { velocity, opportunities, winRate: parseFloat((winRate * 100).toFixed(1)), avgDeal: Math.round(avgDeal), avgCycle };
};

/**
 * Forecast next month revenue based on 6-month average.
 * @param {Array} leads
 * @returns {{ forecast: number, confidence: number, trend: number }}
 */
export const getForecastRevenue = (leads) => {
  const revenueData = getRevenueByMonth(leads);
  if (!revenueData || revenueData.length === 0) return { forecast: 0, confidence: 0, trend: 0 };

  const nonZero = revenueData.filter((d) => d.revenue > 0);
  if (nonZero.length === 0) return { forecast: 0, confidence: 0, trend: 0 };

  const avg = nonZero.reduce((s, d) => s + d.revenue, 0) / nonZero.length;
  const recent = revenueData.slice(-2);
  const trend = recent.length === 2 && recent[0].revenue > 0
    ? parseFloat((((recent[1].revenue - recent[0].revenue) / recent[0].revenue) * 100).toFixed(1))
    : 0;
  const forecast = Math.round(avg * (1 + trend / 100));
  const confidence = Math.min(95, Math.round(60 + nonZero.length * 5));

  return { forecast, confidence, trend };
};

/**
 * Top performers ranked by won revenue.
 * @param {Array} leads
 * @returns {Array<{owner, revenue, deals, percentage}>}
 */
export const getTopPerformers = (leads) => {
  if (!leads || leads.length === 0) return [];
  const wonLeads = leads.filter((l) => l.status === 'Won' && l.owner);
  if (wonLeads.length === 0) return [];

  const ownerMap = {};
  wonLeads.forEach((l) => {
    if (!ownerMap[l.owner]) ownerMap[l.owner] = { owner: l.owner, revenue: 0, deals: 0 };
    ownerMap[l.owner].revenue += l.value || 0;
    ownerMap[l.owner].deals++;
  });

  const sorted = Object.values(ownerMap).sort((a, b) => b.revenue - a.revenue);
  const maxRevenue = sorted[0]?.revenue || 1;

  return sorted.map((p) => ({
    ...p,
    percentage: parseFloat(((p.revenue / maxRevenue) * 100).toFixed(0)),
  }));
};

/**
 * Activity heatmap data for the current month (day 1 to today).
 * @param {Array} leads
 * @returns {Array<{day, count, activities}>}
 */
export const getActivityHeatmapData = (leads) => {
  if (!leads) return [];
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const dayMap = {};
  for (let d = 1; d <= daysInMonth; d++) {
    dayMap[d] = { day: d, count: 0, activities: [] };
  }

  leads.forEach((lead) => {
    const events = [
      { date: lead.createdAt, type: 'Lead Created' },
      { date: lead.contactedAt, type: 'Contacted' },
      { date: lead.meetingAt, type: 'Meeting' },
      { date: lead.proposalAt, type: 'Proposal' },
      { date: lead.wonAt, type: 'Won' },
    ];
    events.forEach(({ date, type }) => {
      if (!date) return;
      const d = new Date(date);
      if (d.getFullYear() === year && d.getMonth() === month) {
        const day = d.getDate();
        if (dayMap[day]) {
          dayMap[day].count++;
          dayMap[day].activities.push(type);
        }
      }
    });
  });

  return Object.values(dayMap);
};

/**
 * Growth percentage comparing current vs previous period value.
 * @param {number} current
 * @param {number} previous
 * @returns {number}
 */
export const getGrowthRate = (current, previous) => {
  if (previous === 0) return current > 0 ? 100 : 0;
  return parseFloat((((current - previous) / previous) * 100).toFixed(1));
};
