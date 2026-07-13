import React, { memo } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LabelList,
} from 'recharts';
import { useTheme } from '../../context/ThemeContext';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 border border-slate-650 p-3 rounded-xl shadow-xl text-sm border-slate-700">
        <p className="font-semibold text-white mb-1">{label}</p>
        <p className="text-emerald-400 font-bold">{payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

/**
 * Line chart showing monthly win rate trend.
 *
 * @param {{ data: Array }} props
 */
const LineChartCard = ({ data = [] }) => {
  const { isDarkMode } = useTheme();
  const hasData = data.some((d) => d.rate > 0);
  const strokeColor = isDarkMode ? '#334155' : '#e2e8f0';

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 h-full flex flex-col transition-colors duration-200">
      <div className="mb-4">
        <h3 className="text-slate-800 dark:text-white font-semibold text-base transition-colors">Monthly Conversion Trend</h3>
        <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 transition-colors">Won leads ratio (%) per month (last 6 months)</p>
      </div>

      <div className="flex-1 w-full min-h-[220px]">
        {!hasData ? (
          <div className="h-full flex items-center justify-center text-slate-400 dark:text-slate-500 text-sm">
            No conversion data available
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 20, right: 30, left: -25, bottom: 0 }}>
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
                tick={{ fill: isDarkMode ? '#94a3b8' : '#64748b', fontSize: 12 }}
                tickFormatter={(v) => `${v}%`}
                domain={[0, 100]}
                ticks={[0, 25, 50, 75, 100]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="rate"
                stroke="#22c55e"
                strokeWidth={2.5}
                dot={{ r: 4, fill: '#22c55e', strokeWidth: 0 }}
                activeDot={{ r: 6, fill: '#22c55e', strokeWidth: 0 }}
                animationDuration={1200}
              >
                <LabelList
                  dataKey="rate"
                  position="top"
                  formatter={(v) => `${v}%`}
                  style={{ fill: '#22c55e', fontSize: 11, fontWeight: 700 }}
                />
              </Line>
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default memo(LineChartCard);
