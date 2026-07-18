import React, { memo } from 'react';
import { CalendarDays } from 'lucide-react';

const INTENSITY_COLORS = [
  'bg-slate-100 dark:bg-slate-700/60 text-slate-400 dark:text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-650', // 0 - none
  'bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900', // 1 - very low
  'bg-blue-100 dark:bg-blue-900/70 text-blue-800 dark:text-blue-200 hover:bg-blue-200 dark:hover:bg-blue-850', // 2 - low
  'bg-blue-200 dark:bg-blue-800/80 text-blue-950 dark:text-blue-100 hover:bg-blue-300 dark:hover:bg-blue-700', // 3 - medium
  'bg-blue-400 dark:bg-blue-600 text-white hover:bg-blue-500 dark:hover:bg-blue-500', // 4 - high
  'bg-blue-600 dark:bg-blue-400 text-white hover:bg-blue-750 dark:hover:bg-blue-350', // 5+ - very high
];

const getIntensityClass = (count) => {
  if (count === 0) return INTENSITY_COLORS[0];
  if (count === 1) return INTENSITY_COLORS[1];
  if (count === 2) return INTENSITY_COLORS[2];
  if (count === 3) return INTENSITY_COLORS[3];
  if (count === 4) return INTENSITY_COLORS[4];
  return INTENSITY_COLORS[5];
};

/**
 * GitHub-style daily activity heatmap for the current month.
 * Shows numbered day cells colored by activity intensity.
 * Supported in both light and dark modes.
 *
 * @param {{ data: Array }} props
 */
const ActivityHeatmap = ({ data = [] }) => {
  const totalActivities = data.reduce((s, d) => s + d.count, 0);
  const activeDays = data.filter((d) => d.count > 0).length;
  const totalDays = data.length;

  const rows = [
    data.slice(0, 10),
    data.slice(10, 20),
    data.slice(20, 30),
    data.slice(30),
  ].filter((row) => row.length > 0);

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 flex flex-col transition-colors duration-200">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-slate-800 dark:text-white font-semibold text-base transition-colors">Daily Sales Activity Grid</h3>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 transition-colors">
            Visual contribution grid showing sales team workflow touchpoints over the last 30 days
          </p>
        </div>
        <CalendarDays size={18} className="text-slate-400 dark:text-slate-500 flex-shrink-0 mt-1" />
      </div>

      <div className="space-y-2 flex-1 flex flex-col justify-center">
        {rows.map((row, rowIdx) => (
          <div key={rowIdx} className="flex gap-1.5 justify-center sm:justify-start">
            {row.map((day) => (
              <div
                key={day.day}
                className={`relative group w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center text-xs font-semibold cursor-pointer transition-all duration-200 hover:scale-110 hover:shadow-md ${getIntensityClass(day.count)}`}
                title={`Day ${day.day}: ${day.count} activities`}
              >
                {day.day}
                {/* Tooltip */}
                {day.count > 0 && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-900 border border-slate-600 rounded-lg px-2.5 py-1.5 text-xs whitespace-nowrap hidden group-hover:block z-10 shadow-xl pointer-events-none">
                    <p className="font-semibold text-white">Day {day.day}</p>
                    <p className="text-blue-400">{day.count} activities</p>
                    {day.activities.slice(0, 2).map((a, i) => (
                      <p key={i} className="text-slate-400">{a}</p>
                    ))}
                    {day.activities.length > 2 && (
                      <p className="text-slate-500">+{day.activities.length - 2} more</p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-3 border-t border-slate-100 dark:border-slate-700 transition-colors">
        <div className="flex items-center gap-1.5">
          <span className="text-slate-400 dark:text-slate-500 text-xs">Less</span>
          {INTENSITY_COLORS.map((cls, i) => {
            // Extract only bg class
            const bgClass = cls.split(' ').find(c => c.startsWith('bg-'));
            return <span key={i} className={`w-3 h-3 rounded-sm ${bgClass}`} />;
          })}
          <span className="text-slate-400 dark:text-slate-500 text-xs">More</span>
        </div>
        <p className="text-slate-500 dark:text-slate-400 text-xs transition-colors">
          {activeDays}/{totalDays} Active Days ({totalActivities} Touchpoints)
        </p>
      </div>
    </div>
  );
};

export default memo(ActivityHeatmap);
