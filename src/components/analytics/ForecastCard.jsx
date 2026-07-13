import React, { memo } from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const formatINR = (v) => {
  if (v >= 100000) return `₹${(v / 100000).toFixed(2)}L`;
  if (v >= 1000) return `₹${(v / 1000).toFixed(0)}K`;
  return `₹${v}`;
};

/**
 * Revenue forecast card for next month.
 * Supported in both light and dark modes.
 *
 * @param {{ data: Object }} props
 */
const ForecastCard = ({ data = {} }) => {
  const { forecast = 0, confidence = 0, trend = 0 } = data;
  const isPositive = trend >= 0;

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 flex flex-col transition-colors duration-200">
      <div className="flex items-center gap-2 mb-4">
        <Activity size={18} className="text-blue-600 dark:text-blue-400" />
        <h3 className="text-slate-800 dark:text-white font-semibold text-base transition-colors">Revenue Forecast</h3>
      </div>

      <div className="text-center py-4">
        <p className="text-slate-500 dark:text-slate-400 text-xs mb-2 transition-colors">Predicted Revenue — Next Month</p>
        <p className="text-3xl font-extrabold text-blue-600 dark:text-blue-400 transition-colors">{formatINR(forecast)}</p>
        <div className={`flex items-center justify-center gap-1 mt-2 text-sm font-semibold ${isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-650 dark:text-red-400'}`}>
          {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          <span>{isPositive ? '+' : ''}{trend}% vs last month</span>
        </div>
      </div>

      <div className="mt-2 flex-1 flex flex-col justify-end">
        <div className="flex items-center justify-between mb-2">
          <span className="text-slate-500 dark:text-slate-400 text-xs transition-colors">Confidence Score</span>
          <span className="text-slate-800 dark:text-white text-xs font-bold transition-colors">{confidence}%</span>
        </div>
        <div className="h-2 bg-slate-100 dark:bg-slate-750 rounded-full overflow-hidden transition-colors">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full transition-all duration-700"
            style={{ width: `${confidence}%` }}
          />
        </div>

        <div className="mt-4 bg-slate-50 dark:bg-slate-700/40 border border-slate-100 dark:border-transparent rounded-xl p-3 text-center transition-colors">
          <p className="text-slate-400 dark:text-slate-500 text-xs">Based on 6-month rolling average</p>
          <p className="text-slate-700 dark:text-slate-200 text-xs mt-1 font-medium transition-colors">
            {confidence >= 80 ? '🎯 High confidence projection' : confidence >= 60 ? '📊 Moderate confidence' : '⚠️ Limited data — add more leads'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default memo(ForecastCard);
