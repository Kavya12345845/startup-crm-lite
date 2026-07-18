import React, { useState, memo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="bg-slate-900 border border-slate-600 p-3 rounded-xl shadow-xl text-sm">
        <div className="flex items-center gap-2 font-semibold text-white mb-1">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
          {d.displayName || d.name}
        </div>
        <p className="text-slate-300">{d.value} Leads</p>
        <p className="text-slate-400 text-xs">{d.percentage}%</p>
      </div>
    );
  }
  return null;
};

/**
 * Donut pie chart showing lead status distribution.
 *
 * @param {{ data: Array }} props
 */
const PieChartCard = ({ data = [] }) => {
  const [activeIndex, setActiveIndex] = useState(null);
  const total = data.reduce((s, d) => s + d.value, 0);
  const hasData = data.length > 0 && total > 0;

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 h-full flex flex-col transition-colors duration-200">
      <div className="mb-1">
        <h3 className="text-slate-800 dark:text-white font-semibold text-base transition-colors">Pipeline Distribution</h3>
        <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 transition-colors">Lead split across sales pipeline stages.</p>
      </div>

      {!hasData ? (
        <div className="flex-1 flex items-center justify-center text-slate-400 dark:text-slate-500 text-sm py-16">
          No data available
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row items-center gap-6 mt-4 flex-1">
          {/* Donut Chart with center label overlay */}
          <div className="relative w-48 h-48 flex-shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={78}
                  paddingAngle={2}
                  dataKey="value"
                  animationDuration={900}
                  onMouseEnter={(_, index) => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  {data.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.color}
                      stroke="transparent"
                      opacity={activeIndex === null || activeIndex === index ? 1 : 0.35}
                      style={{ transition: 'opacity 0.2s', cursor: 'pointer' }}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            {/* Center label absolutely positioned */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold text-slate-800 dark:text-white transition-colors">{total}</span>
              <span className="text-slate-500 dark:text-slate-400 text-xs transition-colors">Total Leads</span>
            </div>
          </div>

          {/* Legend */}
          <div className="flex-1 space-y-2 w-full">
            {data.map((entry, i) => (
              <div
                key={i}
                className={`flex items-center justify-between text-sm transition-opacity duration-200 ${
                  activeIndex !== null && activeIndex !== i ? 'opacity-40' : 'opacity-100'
                }`}
                onMouseEnter={() => setActiveIndex(i)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: entry.color }} />
                  <span className="text-slate-600 dark:text-slate-300 text-xs transition-colors">{entry.displayName || entry.name}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-slate-800 dark:text-white text-xs transition-colors">{entry.value}</span>
                  <span className="text-slate-400 dark:text-slate-500 text-xs">({entry.percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default memo(PieChartCard);
