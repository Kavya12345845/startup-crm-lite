import React, { useMemo } from 'react';

/**
 * @typedef {Object} Lead
 * @property {string} id - Lead identifier
 * @property {string} name - Lead name
 * @property {string} company - Company name
 * @property {string} status - Lead status (e.g., 'New', 'Contacted', 'Qualified', 'Proposal', 'Won')
 * @property {string} dateAdded - Date the lead was added
 */

/**
 * @typedef {Object} PipelineOverviewProps
 * @property {Lead[]} leads - Array of lead objects to process
 */

/**
 * Renders a visual horizontal bar representing the distribution of leads by status.
 * 
 * @param {PipelineOverviewProps} props - Component props
 * @returns {JSX.Element}
 */
const PipelineOverview = ({ leads }) => {
  // Define status categories and their corresponding colors
  const statusConfig = {
    'New': { label: 'New', color: 'bg-blue-600' },
    'Contacted': { label: 'Contacted', color: 'bg-amber-500' },
    'Qualified': { label: 'Qualified', color: 'bg-indigo-500' },
    'Proposal': { label: 'Proposal', color: 'bg-purple-500' },
    'Won': { label: 'Won', color: 'bg-green-500' },
  };

  // Calculate the counts and percentages for each status
  const pipelineStats = useMemo(() => {
    const totalLeads = leads.length;
    if (totalLeads === 0) return [];

    const counts = leads.reduce((acc, lead) => {
      acc[lead.status] = (acc[lead.status] || 0) + 1;
      return acc;
    }, {});

    return Object.keys(statusConfig).map(statusKey => {
      const count = counts[statusKey] || 0;
      const percentage = (count / totalLeads) * 100;
      
      return {
        key: statusKey,
        label: statusConfig[statusKey].label,
        color: statusConfig[statusKey].color,
        count,
        percentage
      };
    });
  }, [leads]);

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm mt-6 transition-colors duration-200">
      <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Pipeline Overview</h3>
      
      {leads.length === 0 ? (
        <p className="text-slate-500 dark:text-slate-400 text-sm">No active leads in pipeline.</p>
      ) : (
        <>
          {/* Visual Stacked Bar */}
          <div className="w-full h-4 rounded-full overflow-hidden flex bg-slate-100 dark:bg-slate-700">
            {pipelineStats.map(stat => (
              stat.percentage > 0 && (
                <div 
                  key={stat.key}
                  className={`h-full ${stat.color} transition-all duration-500`}
                  style={{ width: `${stat.percentage}%` }}
                  title={`${stat.label}: ${stat.count} (${stat.percentage.toFixed(1)}%)`}
                />
              )
            ))}
          </div>

          {/* Legend */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-4">
            {pipelineStats.map(stat => (
              <div key={stat.key} className="flex flex-col">
                <div className="flex items-center text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span className={`w-3 h-3 rounded-full ${stat.color} mr-2`}></span>
                  {stat.label}
                </div>
                <div className="text-2xl font-bold text-slate-800 dark:text-white ml-5">
                  {stat.count}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default PipelineOverview;
