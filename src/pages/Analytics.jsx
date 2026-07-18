import React, { useState } from 'react';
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

/**
 * Main Analytics Dashboard page.
 * Orchestrates all analytics components, date filtering, and supports responsive layouts:
 * - Mobile: charts stack vertically (1 column)
 * - Tablet/Desktop: charts display side-by-side (2 columns)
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
    <div className="min-h-full bg-slate-50 dark:bg-slate-900 transition-colors duration-200 pb-20 sm:pb-6">
      <div className="max-w-[1600px] mx-auto p-4 md:p-6 space-y-6">

        {/* Page Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-white transition-colors duration-200">
            Analytics Dashboard
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 transition-colors duration-200">
            Track sales performance and growth trends.
          </p>
        </div>

        {/* Date Filters */}
        <AnalyticsFilters activePreset={datePreset} onPresetChange={setDatePreset} />

        {/* Content Section */}
        {!hasLeads ? (
          <EmptyAnalyticsState />
        ) : (
          <>
            {/* KPI Summary Cards */}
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

            {/* Row 1: Pipeline Distribution + Sales Funnel */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <PieChartCard data={statusDistribution} />
              <FunnelChartCard data={funnelData} />
            </div>

            {/* Row 2: Monthly Lead Growth + Conversion Trend */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <BarChartCard data={monthlyLeads} />
              <LineChartCard data={conversionByMonth} />
            </div>

            {/* Row 3: Revenue Growth + Acquisition Channels */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <RevenueChartCard data={revenueByMonth} />
              <LeadSourceChart data={leadSourceStats} />
            </div>

            {/* Row 4: Activity Heatmap + Top Performers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ActivityHeatmap data={activityHeatmap} />
              <TopPerformersCard data={topPerformers} />
            </div>

            {/* Row 5: Forecast + Sales Velocity */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ForecastCard data={forecastRevenue} />
              <SalesVelocityCard data={salesVelocity} />
            </div>
          </>
        )}

        {/* Footer */}
        <footer className="text-center py-4 border-t border-slate-200 dark:border-slate-800 transition-colors duration-200">
          <p className="text-slate-500 dark:text-slate-400 text-xs">© 2026 CRM Lite. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default Analytics;
export { Analytics };
