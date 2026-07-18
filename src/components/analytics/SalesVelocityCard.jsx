import React, { memo } from 'react';
import { Zap } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const formatINR = (v) => {
  if (v >= 100000) return `₹${(v / 100000).toFixed(1)}L`;
  if (v >= 1000) return `₹${(v / 1000).toFixed(0)}K`;
  return `₹${v}`;
};

/**
 * Sales velocity widget showing daily revenue rate.
 * Supported in both light and dark modes.
 *
 * @param {{ data: Object }} props
 */
const SalesVelocityCard = ({ data = {} }) => {
  const { isDarkMode } = useTheme();
  const { velocity = 0, opportunities = 0, winRate = 0, avgDeal = 0, avgCycle = 0 } = data;

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 flex flex-col transition-colors duration-200">
      <div className="flex items-center gap-2 mb-4">
        <Zap size={18} className="text-amber-500 dark:text-amber-400" />
        <h3 className="text-slate-800 dark:text-white font-semibold text-base transition-colors">Sales Velocity</h3>
      </div>

      <div className="text-center py-4">
        <p className="text-slate-500 dark:text-slate-400 text-xs mb-2 transition-colors">Revenue Generated Per Day</p>
        <p className="text-3xl font-extrabold text-amber-500 dark:text-amber-400 transition-colors">{formatINR(velocity)}</p>
        <p className="text-slate-400 dark:text-slate-500 text-xs mt-1">/day</p>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-2">
        <div className="bg-slate-50 dark:bg-slate-700/40 border border-slate-100 dark:border-transparent rounded-xl p-3 transition-colors">
          <p className="text-slate-400 dark:text-slate-500 text-xs mb-1 font-medium">Opportunities</p>
          <p className="text-slate-800 dark:text-white font-bold text-lg transition-colors">{opportunities}</p>
        </div>
        <div className="bg-slate-50 dark:bg-slate-700/40 border border-slate-100 dark:border-transparent rounded-xl p-3 transition-colors">
          <p className="text-slate-400 dark:text-slate-500 text-xs mb-1 font-medium">Win Rate</p>
          <p className="text-emerald-600 dark:text-emerald-400 font-bold text-lg transition-colors">{winRate}%</p>
        </div>
        <div className="bg-slate-50 dark:bg-slate-700/40 border border-slate-100 dark:border-transparent rounded-xl p-3 transition-colors">
          <p className="text-slate-400 dark:text-slate-500 text-xs mb-1 font-medium">Avg Deal Size</p>
          <p className="text-blue-600 dark:text-blue-400 font-bold text-lg transition-colors">{formatINR(avgDeal)}</p>
        </div>
        <div className="bg-slate-50 dark:bg-slate-700/40 border border-slate-100 dark:border-transparent rounded-xl p-3 transition-colors">
          <p className="text-slate-400 dark:text-slate-500 text-xs mb-1 font-medium">Sales Cycle</p>
          <p className="text-violet-600 dark:text-violet-400 font-bold text-lg transition-colors">{avgCycle}d</p>
        </div>
      </div>

      <div className="mt-4 text-xs text-slate-400 dark:text-slate-500 text-center">
        (Opportunities × Win Rate × Avg Deal) ÷ Cycle
      </div>
    </div>
  );
};

export default memo(SalesVelocityCard);
