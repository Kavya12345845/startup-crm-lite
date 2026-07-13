import React, { memo } from 'react';

/**
 * Visual sales conversion funnel with custom trapezoid shapes.
 * Shows stage counts, conversion %, and drop-off % matching screenshot design.
 *
 * @param {{ data: Array }} props
 */
const FunnelChartCard = ({ data = [] }) => {
  const hasData = data.length > 0;
  const maxCount = data[0]?.count || 1;

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 h-full flex flex-col transition-colors duration-200">
      <div className="mb-4">
        <h3 className="text-slate-800 dark:text-white font-semibold text-base transition-colors">Sales Conversion Funnel</h3>
        <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 transition-colors">Track stage conversion efficiency and funnel leakage.</p>
      </div>

      {!hasData ? (
        <div className="flex-1 flex items-center justify-center text-slate-400 dark:text-slate-500 text-sm">
          No funnel data available
        </div>
      ) : (
        <div className="flex gap-4 flex-1">
          {/* Visual Funnel */}
          <div className="flex flex-col justify-around gap-1 flex-shrink-0 w-32">
            {data.map((stage, i) => {
              const widthPct = Math.max(30, (stage.count / maxCount) * 100);
              return (
                <div key={stage.stage} className="flex justify-center">
                  <div
                    className="h-9 rounded-sm flex items-center justify-center transition-all duration-500"
                    style={{
                      width: `${widthPct}%`,
                      backgroundColor: stage.color,
                      opacity: 0.9,
                      clipPath: i < data.length - 1
                        ? `polygon(0 0, 100% 0, ${100 - (100 - Math.max(30, (data[i + 1]?.count / maxCount) * 100)) / 2}% 100%, ${(100 - Math.max(30, (data[i + 1]?.count / maxCount) * 100)) / 2}% 100%)`
                        : 'none',
                    }}
                  />
                </div>
              );
            })}
          </div>

          {/* Stage details */}
          <div className="flex-1 flex flex-col justify-around gap-1">
            {data.map((stage, i) => (
              <div key={stage.stage} className="flex items-start gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0 mt-1"
                  style={{ backgroundColor: stage.color }}
                />
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-slate-800 dark:text-white text-xs font-semibold transition-colors">{stage.stage}</span>
                    <span className="font-bold text-slate-800 dark:text-white text-xs transition-colors">{stage.count} ({stage.convRate}%)</span>
                  </div>
                  <div className="text-slate-500 dark:text-slate-400 text-xs transition-colors">
                    {i === 0 ? (
                      <span>Conv. 100% from prev</span>
                    ) : (
                      <>
                        <span>Conv. {stage.convRate}% from prev</span>
                        {stage.dropOff > 0 && (
                          <span className="text-red-500 dark:text-red-400 ml-1">-{stage.dropOff}% drop-off</span>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default memo(FunnelChartCard);
