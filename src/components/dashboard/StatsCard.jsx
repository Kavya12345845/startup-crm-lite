import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

/**
 * @typedef {Object} StatsCardProps
 * @property {string} title - The title of the statistic
 * @property {string|number} value - The main value to display
 * @property {React.ReactNode} icon - Lucide icon component
 * @property {number} change - Percentage change compared to last period
 * @property {'primary'|'success'|'warning'|'danger'} color - The color theme for the icon background
 */

/**
 * Renders a statistic card showing a metric, icon, and percentage change.
 * 
 * @param {StatsCardProps} props - The props for the component
 * @returns {JSX.Element}
 */
const StatsCard = ({ title, value, icon, change, color }) => {
  // Determine color classes based on the passed color prop
  const colorMap = {
    primary: 'bg-blue-100 text-blue-600',
    success: 'bg-green-100 text-green-600',
    warning: 'bg-amber-100 text-amber-600',
    danger: 'bg-red-100 text-red-600',
  };

  const iconClasses = colorMap[color] || colorMap.primary;
  const isPositive = change >= 0;

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col transition-colors duration-200">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <h3 className="text-2xl font-bold text-slate-800 dark:text-white">{value}</h3>
        </div>
        <div className={`p-3 rounded-lg ${iconClasses} dark:bg-opacity-20`}>
          {icon}
        </div>
      </div>
      
      <div className="mt-4 flex items-center text-sm">
        <span 
          className={`flex items-center font-medium ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}
        >
          {isPositive ? <ArrowUpRight size={16} className="mr-1" /> : <ArrowDownRight size={16} className="mr-1" />}
          {Math.abs(change)}%
        </span>
        <span className="text-slate-500 dark:text-slate-400 ml-2">vs last month</span>
      </div>
    </div>
  );
};

export default StatsCard;
