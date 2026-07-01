import React, { memo } from 'react';
import { Zap, TrendingUp, TrendingDown } from 'lucide-react';

const formatINR = (v) => {
  if (v >= 100000) return `₹${(v / 100000).toFixed(1)}L`;
  if (v >= 1000) return `₹${(v / 1000).toFixed(0)}K`;
  return `₹${v}`;
};

/**
 * Sales velocity widget showing daily revenue rate.
 *
 * @param {{ data: Object }} props
 */
const SalesVelocityCard = ({ data = {} }) => {
  const { velocity = 0, opportunities = 0, winRate = 0, avgDeal = 0, avgCycle = 0 } = data;

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <Zap size={18} className="text-amber-400" />
        <h3 className="text-white font-semibold text-base">Sales Velocity</h3>
      </div>

      <div className="text-center py-4">
        <p className="text-slate-400 text-xs mb-2">Revenue Generated Per Day</p>
        <p className="text-3xl font-bold text-amber-400">{formatINR(velocity)}</p>
        <p className="text-slate-500 text-xs mt-1">/day</p>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-2">
        <div className="bg-slate-700/40 rounded-xl p-3">
          <p className="text-slate-500 text-xs mb-1">Opportunities</p>
          <p className="text-white font-bold text-lg">{opportunities}</p>
        </div>
        <div className="bg-slate-700/40 rounded-xl p-3">
          <p className="text-slate-500 text-xs mb-1">Win Rate</p>
          <p className="text-emerald-400 font-bold text-lg">{winRate}%</p>
        </div>
        <div className="bg-slate-700/40 rounded-xl p-3">
          <p className="text-slate-500 text-xs mb-1">Avg Deal Size</p>
          <p className="text-blue-400 font-bold text-lg">{formatINR(avgDeal)}</p>
        </div>
        <div className="bg-slate-700/40 rounded-xl p-3">
          <p className="text-slate-500 text-xs mb-1">Sales Cycle</p>
          <p className="text-violet-400 font-bold text-lg">{avgCycle}d</p>
        </div>
      </div>

      <div className="mt-4 text-xs text-slate-500 text-center">
        (Opportunities × Win Rate × Avg Deal) ÷ Cycle
      </div>
    </div>
  );
};

export default memo(SalesVelocityCard);
