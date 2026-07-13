import React, { memo } from 'react';

const PRESETS = [
  { label: '7 Days', value: '7d' },
  { label: '30 Days', value: '30d' },
  { label: '90 Days', value: '90d' },
  { label: 'This Year', value: 'year' },
];

/**
 * Date range filter tabs for the Analytics Dashboard.
 * 
 * @param {{ activePreset: string, onPresetChange: Function }} props
 */
const AnalyticsFilters = ({ activePreset, onPresetChange }) => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex items-center gap-1 bg-white dark:bg-slate-800 rounded-xl p-1 border border-slate-200 dark:border-slate-700 shadow-sm transition-colors duration-200">
        {PRESETS.map((preset) => (
          <button
            key={preset.value}
            onClick={() => onPresetChange(preset.value)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
              activePreset === preset.value
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/15'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 hover:bg-slate-100 dark:hover:text-white dark:hover:bg-slate-700'
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-1.5 ml-auto text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
        <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
        Calculated in real-time
      </div>
    </div>
  );
};

export default memo(AnalyticsFilters);
