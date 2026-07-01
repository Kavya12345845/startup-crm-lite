import React, { memo } from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

const formatINR = (v) => {
  if (v >= 100000) return `₹${(v / 100000).toFixed(2)}L`;
  if (v >= 1000) return `₹${(v / 1000).toFixed(0)}K`;
  return `₹${v}`;
};

/**
 * Revenue forecast card for next month.
 *
 * @param {{ data: Object }} props
 */
const ForecastCard = ({ data = {} }) => {
  const { forecast = 0, confidence = 0, trend = 0 } = data;
  const isPositive = trend >= 0;

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <Activity size={18} className="text-blue-400" />
        <h3 className="text-white font-semibold text-base">Revenue Forecast</h3>
      </div>

      <div className="text-center py-4">
        <p className="text-slate-400 text-xs mb-2">Predicted Revenue — Next Month</p>
        <p className="text-3xl font-bold text-blue-400">{formatINR(forecast)}</p>
        <div className={`flex items-center justify-center gap-1 mt-2 text-sm font-semibold ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
          {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          <span>{isPositive ? '+' : ''}{trend}% vs last month</span>
        </div>
      </div>

      <div className="mt-2">
        <div className="flex items-center justify-between mb-2">
          <span className="text-slate-400 text-xs">Confidence Score</span>
          <span className="text-white text-xs font-bold">{confidence}%</span>
        </div>
        <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full transition-all duration-700"
            style={{ width: `${confidence}%` }}
          />
        </div>

        <div className="mt-4 bg-slate-700/40 rounded-xl p-3 text-center">
          <p className="text-slate-400 text-xs">Based on 6-month rolling average</p>
          <p className="text-white text-xs mt-1 font-medium">
            {confidence >= 80 ? '🎯 High confidence projection' : confidence >= 60 ? '📊 Moderate confidence' : '⚠️ Limited data — add more leads'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default memo(ForecastCard);
