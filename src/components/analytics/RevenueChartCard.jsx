import React, { memo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LabelList,
} from 'recharts';
import { useTheme } from '../../context/ThemeContext';

const formatINR = (value) => {
  if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
  if (value >= 1000) return `₹${(value / 1000).toFixed(0)}K`;
  return `₹${value}`;
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 border border-slate-600 p-3 rounded-xl shadow-xl text-sm border-slate-700">
        <p className="font-semibold text-white mb-1">{label} Revenue</p>
        <p className="text-emerald-400 font-bold">{formatINR(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

const CustomLabel = ({ x, y, value }) => {
  if (!value || value === 0) return null;
  return (
    <text x={x} y={y - 8} textAnchor="middle" style={{ fill: '#22c55e', fontSize: 11, fontWeight: 700 }}>
      {formatINR(value)}
    </text>
  );
};

/**
 * Area chart showing monthly won revenue trend.
 *
 * @param {{ data: Array }} props
 */
const RevenueChartCard = ({ data = [] }) => {
  const { isDarkMode } = useTheme();
  const hasData = data.some((d) => d.revenue > 0);
  const strokeColor = isDarkMode ? '#334155' : '#e2e8f0';

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 h-full flex flex-col transition-colors duration-200">
      <div className="mb-4">
        <h3 className="text-slate-800 dark:text-white font-semibold text-base transition-colors">Revenue Growth Trend</h3>
        <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 transition-colors">Monthly won revenue from closed deals over the last 6 months</p>
      </div>

      <div className="flex-1 w-full min-h-[220px]">
        {!hasData ? (
          <div className="h-full flex items-center justify-center text-slate-400 dark:text-slate-500 text-sm">
            No revenue data available
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 25, right: 20, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22c55e" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#22c55e" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={strokeColor} />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: isDarkMode ? '#94a3b8' : '#64748b', fontSize: 12 }}
                dy={8}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: isDarkMode ? '#94a3b8' : '#64748b', fontSize: 11 }}
                tickFormatter={formatINR}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#22c55e"
                strokeWidth={2.5}
                fill="url(#revenueGrad)"
                dot={{ r: 4, fill: '#22c55e', strokeWidth: 0 }}
                activeDot={{ r: 6, fill: '#22c55e', strokeWidth: 0 }}
                animationDuration={1000}
              >
                <LabelList content={<CustomLabel />} />
              </Area>
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default memo(RevenueChartCard);
