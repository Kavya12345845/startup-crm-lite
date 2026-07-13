import React, { memo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, LabelList,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 border border-slate-600 p-3 rounded-xl shadow-xl text-sm">
        <p className="font-semibold text-white mb-1">{label}</p>
        <p className="text-blue-400 font-bold">{payload[0].value} Leads</p>
      </div>
    );
  }
  return null;
};

/**
 * Bar chart showing monthly lead acquisition over last 6 months.
 *
 * @param {{ data: Array }} props
 */
const BarChartCard = ({ data = [] }) => {
  const hasData = data.some((d) => d.leads > 0);
  const maxVal = Math.max(...data.map((d) => d.leads), 0);

  const BAR_COLORS = [
    '#4ade80', '#22c55e', '#f59e0b', '#a855f7', '#06b6d4', '#ef4444',
  ];

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 h-full flex flex-col transition-colors duration-200">
      <div className="mb-4">
        <h3 className="text-slate-800 dark:text-white font-semibold text-base transition-colors">Monthly Lead Growth</h3>
        <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 transition-colors">Total leads registered per month (last 6 months)</p>
      </div>

      <div className="flex-1 w-full min-h-[220px]">
        {!hasData ? (
          <div className="h-full flex items-center justify-center text-slate-500 text-sm">
            No lead data available
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 10, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
                dy={8}
              />
              <YAxis
                allowDecimals={false}
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
              />
              <Tooltip cursor={{ fill: 'rgba(148,163,184,0.05)' }} content={<CustomTooltip />} />
              <Bar dataKey="leads" radius={[5, 5, 0, 0]} animationDuration={900} barSize={36}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={BAR_COLORS[index % BAR_COLORS.length]} />
                ))}
                <LabelList
                  dataKey="leads"
                  position="top"
                  style={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default memo(BarChartCard);
