import React, { useState, Suspense } from 'react';
import { useLeads } from '../context/LeadContext';
import useAnalytics from '../hooks/useAnalytics';

import AnalyticsFilters from '../components/analytics/AnalyticsFilters';
import StatsCards from '../components/analytics/StatsCards';
import PieChartCard from '../components/analytics/PieChartCard';
import FunnelChartCard from '../components/analytics/FunnelChartCard';
import BarChartCard from '../components/analytics/BarChartCard';
import LineChartCard from '../components/analytics/LineChartCard';
import RevenueChartCard from '../components/analytics/RevenueChartCard';
import LeadSourceChart from '../components/analytics/LeadSourceChart';
import ActivityHeatmap from '../components/analytics/ActivityHeatmap';
import TopPerformersCard from '../components/analytics/TopPerformersCard';
import SalesVelocityCard from '../components/analytics/SalesVelocityCard';
import ForecastCard from '../components/analytics/ForecastCard';
import EmptyAnalyticsState from '../components/analytics/EmptyAnalyticsState';
import LoadingSkeleton from '../components/analytics/LoadingSkeleton';

/**
 * Main Analytics Dashboard page.
 * Orchestrates all analytics components and date filtering.
 */
const Analytics = () => {
  const { leads = [] } = useLeads();
  const [datePreset, setDatePreset] = useState('30d');

  const analytics = useAnalytics(leads, datePreset);

  const {
    totalLeads,
    totalLeadsGrowth,
    conversionRate,
    conversionGrowth,
    pipelineValue,
    pipelineGrowth,
    wonRevenue,
    revenueGrowth,
    avgSalesCycle,
    lostRate,
    lostRateChange,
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
  } = analytics;

  const hasLeads = leads.length > 0;

  return (
    <div className="min-h-full bg-slate-900 dark:bg-slate-900 transition-colors duration-200">
      <div className="max-w-[1600px] mx-auto p-4 md:p-6 space-y-6">

        {/* ── Page Header ─────────────────────────────────────────────── */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">
            Analytics Dashboard
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Track sales performance and growth trends.
          </p>
        </div>

        {/* ── Date Filters ─────────────────────────────────────────────── */}
        <AnalyticsFilters activePreset={datePreset} onPresetChange={setDatePreset} />

        {/* ── Empty State ─────────────────────────────────────────────── */}
        {!hasLeads ? (
          <EmptyAnalyticsState />
        ) : (
          <>
            {/* ── KPI Cards ──────────────────────────────────────────── */}
            <StatsCards
              totalLeads={totalLeads}
              totalLeadsGrowth={totalLeadsGrowth}
              conversionRate={conversionRate}
              conversionGrowth={conversionGrowth}
              pipelineValue={pipelineValue}
              pipelineGrowth={pipelineGrowth}
              wonRevenue={wonRevenue}
              revenueGrowth={revenueGrowth}
              avgSalesCycle={avgSalesCycle}
              lostRate={lostRate}
              lostRateChange={lostRateChange}
            />

            {/* ── Row 1: Pipeline Distribution + Sales Funnel ──────── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <PieChartCard data={statusDistribution} />
              <FunnelChartCard data={funnelData} />
            </div>

            {/* ── Row 2: Monthly Lead Growth + Conversion Trend ────── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <BarChartCard data={monthlyLeads} />
              <LineChartCard data={conversionByMonth} />
            </div>

            {/* ── Row 3: Revenue Growth + Acquisition Channels ─────── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RevenueChartCard data={revenueByMonth} />
              <LeadSourceChart data={leadSourceStats} />
            </div>

            {/* ── Row 4: Activity Heatmap + Top Performers ─────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ActivityHeatmap data={activityHeatmap} />
              <TopPerformersCard data={topPerformers} />
            </div>

            {/* ── Row 5: Forecast + Sales Velocity ─────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ForecastCard data={forecastRevenue} />
              <SalesVelocityCard data={salesVelocity} />
            </div>
          </>
        )}

        {/* ── Footer ──────────────────────────────────────────────────── */}
        <footer className="text-center py-4 border-t border-slate-800">
          <p className="text-slate-600 text-xs">© 2025 CRM Lite. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default Analytics;
