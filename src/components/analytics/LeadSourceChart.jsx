import React, { memo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LabelList,
} from 'recharts';
import { useTheme } from '../../context/ThemeContext';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 border border-slate-650 p-3 rounded-xl shadow-xl text-sm border-slate-700">
        <p className="font-semibold text-white mb-1">{label}</p>
        <p className="text-white">{payload[0].value} leads <span className="text-slate-400">({payload[0].payload.percentage}%)</span></p>
      </div>
    );
  }
  return null;
};

/**
 * Horizontal bar chart showing lead acquisition by source channel.
 * Supported in both light and dark modes.
 *
 * @param {{ data: Array }} props
 */
const LeadSourceChart = ({ data = [] }) => {
  const { isDarkMode } = useTheme();
  const hasData = data.length > 0;

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 h-full flex flex-col transition-colors duration-200">
      <div className="mb-4">
        <h3 className="text-slate-800 dark:text-white font-semibold text-base transition-colors">Acquisition Channels</h3>
        <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 transition-colors">Breakdown of opportunities by original lead generation channel</p>
      </div>

      <div className="flex-1 w-full min-h-[220px]">
        {!hasData ? (
          <div className="h-full flex items-center justify-center text-slate-400 dark:text-slate-500 text-sm">
            No source data available
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              layout="vertical"
              margin={{ top: 0, right: 60, left: 10, bottom: 0 }}
            >
              <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: isDarkMode ? '#94a3b8' : '#64748b', fontSize: 11 }} />
              <YAxis
                type="category"
                dataKey="source"
                axisLine={false}
                tickLine={false}
                tick={{ fill: isDarkMode ? '#cbd5e1' : '#475569', fontSize: 12 }}
                width={80}
              />
              <Tooltip cursor={{ fill: 'rgba(148,163,184,0.05)' }} content={<CustomTooltip />} />
              <Bar dataKey="count" radius={[0, 5, 5, 0]} animationDuration={900} barSize={20}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
                <LabelList
                  dataKey="count"
                  position="right"
                  formatter={(v, entry) => {
                    const item = data.find(d => d.count === v);
                    return item ? `${v} (${item.percentage}%)` : v;
                  }}
                  style={{ fill: isDarkMode ? '#94a3b8' : '#64748b', fontSize: 11 }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default memo(LeadSourceChart);
