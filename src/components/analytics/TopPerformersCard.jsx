import React, { memo } from 'react';
import { Trophy } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const formatINR = (value) => {
  if (value >= 100000) return `₹${(value / 100000).toFixed(2)}L`;
  if (value >= 1000) return `₹${(value / 1000).toFixed(0)}K`;
  return `₹${value}`;
};

const BAR_COLORS = ['#2563eb', '#22c55e', '#f59e0b', '#7c3aed', '#ef4444'];

const RankIcon = ({ rank }) => {
  if (rank === 1) return <Trophy size={15} className="text-amber-400" />;
  if (rank === 2) return <Trophy size={15} className="text-slate-400" />;
  if (rank === 3) return <Trophy size={15} className="text-amber-700" />;
  return <span className="text-slate-500 dark:text-slate-400 text-sm font-bold w-4 text-center">{rank}</span>;
};

/**
 * Leaderboard of top performing sales reps ranked by won revenue.
 * Supported in both light and dark modes.
 *
 * @param {{ data: Array }} props
 */
const TopPerformersCard = ({ data = [] }) => {
  const { isDarkMode } = useTheme();
  const totalRevenue = data.reduce((s, p) => s + p.revenue, 0);

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 flex flex-col transition-colors duration-200">
      <div className="mb-4">
        <h3 className="text-slate-800 dark:text-white font-semibold text-base transition-colors">Top Performers Leaderboard</h3>
        <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 transition-colors">Ranking sales representatives by closed won deal revenue.</p>
      </div>

      {data.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-slate-400 dark:text-slate-500 text-sm py-8">
          No performers data available
        </div>
      ) : (
        <>
          <div className="space-y-4 flex-1">
            {data.slice(0, 5).map((performer, i) => (
              <div key={performer.owner} className="flex items-center gap-3">
                {/* Rank */}
                <div className="w-5 flex items-center justify-center flex-shrink-0">
                  <RankIcon rank={i + 1} />
                </div>

                {/* Avatar */}
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                  style={{ backgroundColor: BAR_COLORS[i % BAR_COLORS.length] }}
                >
                  {performer.owner.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                </div>

                {/* Name + Bar */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-slate-700 dark:text-slate-200 text-sm font-medium truncate transition-colors">{performer.owner}</span>
                    <span className="text-slate-800 dark:text-white text-xs font-bold ml-2 flex-shrink-0 transition-colors">
                      {formatINR(performer.revenue)}
                      <span className="text-slate-400 dark:text-slate-500 ml-1">({performer.percentage}%)</span>
                    </span>
                  </div>
                  <div className="h-1.5 bg-slate-100 dark:bg-slate-700/60 rounded-full overflow-hidden transition-colors">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${performer.percentage}%`,
                        backgroundColor: BAR_COLORS[i % BAR_COLORS.length],
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="mt-6 pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center gap-2 transition-colors">
            <Trophy size={16} className="text-amber-400" />
            <span className="text-slate-500 dark:text-slate-400 text-sm transition-colors">Total Won:</span>
            <span className="text-slate-800 dark:text-white font-bold text-sm transition-colors">{formatINR(totalRevenue)}</span>
          </div>
        </>
      )}
    </div>
  );
};

export default memo(TopPerformersCard);
