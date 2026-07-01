import React, { memo } from 'react';
import { CalendarDays } from 'lucide-react';

const PRESETS = [
  { label: 'Last 7 Days', value: '7d' },
  { label: 'Last 30 Days', value: '30d' },
  { label: 'Last 60 Days', value: '90d' },
  { label: 'This Year', value: 'year' },
  { label: 'Custom Range', value: 'custom' },
];

/**
 * Date range filter tabs for the Analytics Dashboard.
 *
 * @param {{ activePreset: string, onPresetChange: Function }} props
 */
const AnalyticsFilters = ({ activePreset, onPresetChange }) => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex items-center gap-1 bg-slate-800 dark:bg-slate-800 rounded-xl p-1 border border-slate-700">
        {PRESETS.map((preset) => (
          <button
            key={preset.value}
            onClick={() => onPresetChange(preset.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap ${
              activePreset === preset.value
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-700'
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-1.5 ml-auto text-xs text-emerald-400">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        Calculated in real-time
      </div>
    </div>
  );
};

export default memo(AnalyticsFilters);
