import React, { memo } from 'react';
import { Users, TrendingUp, TrendingDown, Briefcase, Trophy, Clock, XCircle } from 'lucide-react';

/** Format numbers as Indian Rupees (₹) */
const formatINR = (value) => {
  if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
  if (value >= 1000) return `₹${(value / 1000).toFixed(0)}K`;
  return `₹${value}`;
};

const TrendBadge = ({ value, suffix = '%', inverse = false }) => {
  const isPositive = inverse ? value < 0 : value > 0;
  const isNeutral = value === 0;

  if (isNeutral) {
    return <span className="text-slate-400 dark:text-slate-500 text-xs font-semibold">0%</span>;
  }

  return (
    <span className={`flex items-center gap-0.5 text-xs font-bold ${isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
      {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
      {isPositive ? '+' : ''}{value}{suffix}
    </span>
  );
};

const KPICard = ({ icon: Icon, iconBg, iconColor, label, value, trend, trendLabel, inverse = false }) => (
  <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 flex flex-col gap-3 hover:border-slate-350 dark:hover:border-slate-600 transition-all duration-200 shadow-sm hover:shadow-md">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">{label}</p>
        <p className="text-2xl font-extrabold text-slate-800 dark:text-white transition-colors">{value}</p>
      </div>
      <div className={`p-2.5 rounded-xl ${iconBg}`}>
        <Icon size={20} className={iconColor} />
      </div>
    </div>
    <div className="flex items-center gap-2">
      <TrendBadge value={trend} inverse={inverse} />
      <span className="text-slate-400 dark:text-slate-500 text-xs">{trendLabel}</span>
    </div>
  </div>
);

/**
 * 6 KPI summary cards for the analytics dashboard supporting light and dark themes.
 */
const StatsCards = ({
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
}) => {
  const cards = [
    {
      icon: Users,
      iconBg: 'bg-blue-500/10 dark:bg-blue-500/20',
      iconColor: 'text-blue-600 dark:text-blue-400',
      label: 'Total Leads',
      value: totalLeads,
      trend: totalLeadsGrowth,
      trendLabel: 'vs prev period',
    },
    {
      icon: TrendingUp,
      iconBg: 'bg-emerald-500/10 dark:bg-emerald-500/20',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
      label: 'Conversion Rate',
      value: `${conversionRate}%`,
      trend: conversionGrowth,
      trendLabel: 'vs prev period',
    },
    {
      icon: Briefcase,
      iconBg: 'bg-violet-500/10 dark:bg-violet-500/20',
      iconColor: 'text-violet-600 dark:text-violet-400',
      label: 'Pipeline Value',
      value: formatINR(pipelineValue),
      trend: pipelineGrowth,
      trendLabel: 'vs last 30 days',
    },
    {
      icon: Trophy,
      iconBg: 'bg-amber-500/10 dark:bg-amber-500/20',
      iconColor: 'text-amber-600 dark:text-amber-400',
      label: 'Won Revenue',
      value: formatINR(wonRevenue),
      trend: revenueGrowth,
      trendLabel: 'vs closed deals',
    },
    {
      icon: Clock,
      iconBg: 'bg-cyan-500/10 dark:bg-cyan-500/20',
      iconColor: 'text-cyan-600 dark:text-cyan-400',
      label: 'Avg Sales Cycle',
      value: avgSalesCycle > 0 ? `${avgSalesCycle} Days` : 'N/A',
      trend: 0,
      trendLabel: '15d limit',
    },
    {
      icon: XCircle,
      iconBg: 'bg-red-500/10 dark:bg-red-500/20',
      iconColor: 'text-red-600 dark:text-red-400',
      label: 'Lost Rate',
      value: `${lostRate}%`,
      trend: lostRateChange,
      trendLabel: 'vs total leads',
      inverse: true,
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
      {cards.map((card) => (
        <KPICard key={card.label} {...card} />
      ))}
    </div>
  );
};

export default memo(StatsCards);
