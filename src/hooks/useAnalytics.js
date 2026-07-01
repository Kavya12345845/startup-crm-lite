import { useMemo } from 'react';
import {
  filterLeadsByDate,
  buildDateRange,
  getStatusDistribution,
  getPipelineValue,
  getWonRevenue,
  getAverageSalesCycle,
  getConversionRate,
  getLostRate,
  getMonthlyLeads,
  getConversionByMonth,
  getRevenueByMonth,
  getLeadSourceStats,
  getFunnelData,
  getSalesVelocity,
  getForecastRevenue,
  getTopPerformers,
  getActivityHeatmapData,
  getGrowthRate,
} from '../utils/analyticsHelpers';

/**
 * Centralized analytics hook.
 * Computes all dashboard metrics from raw leads + date preset.
 *
 * @param {Array} leads - All leads from LeadContext
 * @param {string} datePreset - '7d' | '30d' | '90d' | 'year' | 'custom'
 * @param {{ start: Date, end: Date } | null} customRange
 * @returns {Object} All computed analytics metrics
 */
const useAnalytics = (leads = [], datePreset = '30d', customRange = null) => {
  // ── Build date ranges ──────────────────────────────────────────────────────
  const currentRange = useMemo(() => {
    if (datePreset === 'custom' && customRange) return customRange;
    return buildDateRange(datePreset);
  }, [datePreset, customRange]);

  const previousRange = useMemo(() => {
    const { start, end } = currentRange;
    const duration = end - start;
    return { start: new Date(start - duration), end: new Date(start - 1) };
  }, [currentRange]);

  // ── Filtered lead slices ───────────────────────────────────────────────────
  const filteredLeads = useMemo(
    () => filterLeadsByDate(leads, currentRange),
    [leads, currentRange]
  );

  const previousLeads = useMemo(
    () => filterLeadsByDate(leads, previousRange),
    [leads, previousRange]
  );

  // ── KPI values (filtered period) ──────────────────────────────────────────
  const totalLeads = filteredLeads.length;
  const prevTotalLeads = previousLeads.length;

  const conversionRate = useMemo(() => getConversionRate(filteredLeads), [filteredLeads]);
  const prevConversionRate = useMemo(() => getConversionRate(previousLeads), [previousLeads]);

  const pipelineValue = useMemo(() => getPipelineValue(filteredLeads), [filteredLeads]);
  const prevPipelineValue = useMemo(() => getPipelineValue(previousLeads), [previousLeads]);

  const wonRevenue = useMemo(() => getWonRevenue(filteredLeads), [filteredLeads]);
  const prevWonRevenue = useMemo(() => getWonRevenue(previousLeads), [previousLeads]);

  const avgSalesCycle = useMemo(() => getAverageSalesCycle(filteredLeads), [filteredLeads]);

  const lostRate = useMemo(() => getLostRate(filteredLeads), [filteredLeads]);
  const prevLostRate = useMemo(() => getLostRate(previousLeads), [previousLeads]);

  // ── Growth rates ───────────────────────────────────────────────────────────
  const totalLeadsGrowth = useMemo(() => getGrowthRate(totalLeads, prevTotalLeads), [totalLeads, prevTotalLeads]);
  const conversionGrowth = useMemo(() => getGrowthRate(conversionRate, prevConversionRate), [conversionRate, prevConversionRate]);
  const pipelineGrowth = useMemo(() => getGrowthRate(pipelineValue, prevPipelineValue), [pipelineValue, prevPipelineValue]);
  const revenueGrowth = useMemo(() => getGrowthRate(wonRevenue, prevWonRevenue), [wonRevenue, prevWonRevenue]);
  const lostRateChange = useMemo(() => getGrowthRate(lostRate, prevLostRate), [lostRate, prevLostRate]);

  // ── Chart data (always uses all leads for trend charts, filtered for dist) ─
  const statusDistribution = useMemo(() => getStatusDistribution(filteredLeads), [filteredLeads]);

  const monthlyLeads = useMemo(() => getMonthlyLeads(leads), [leads]);

  const conversionByMonth = useMemo(() => getConversionByMonth(leads), [leads]);

  const revenueByMonth = useMemo(() => getRevenueByMonth(leads), [leads]);

  const leadSourceStats = useMemo(() => getLeadSourceStats(filteredLeads), [filteredLeads]);

  const funnelData = useMemo(() => getFunnelData(filteredLeads), [filteredLeads]);

  const salesVelocity = useMemo(() => getSalesVelocity(filteredLeads), [filteredLeads]);

  const forecastRevenue = useMemo(() => getForecastRevenue(leads), [leads]);

  const topPerformers = useMemo(() => getTopPerformers(leads), [leads]);

  const activityHeatmap = useMemo(() => getActivityHeatmapData(leads), [leads]);

  return {
    // KPIs
    totalLeads,
    conversionRate,
    pipelineValue,
    wonRevenue,
    avgSalesCycle,
    lostRate,
    // Growth rates
    totalLeadsGrowth,
    conversionGrowth,
    pipelineGrowth,
    revenueGrowth,
    lostRateChange,
    // Chart data
    statusDistribution,
    monthlyLeads,
    conversionByMonth,
    revenueByMonth,
    leadSourceStats,
    funnelData,
    salesVelocity,
    forecastRevenue,
    topPerformers,
    activityHeatmap,
    // Filtered leads
    filteredLeads,
  };
};

export default useAnalytics;
