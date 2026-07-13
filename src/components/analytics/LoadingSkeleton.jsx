import React, { memo } from 'react';

const SkeletonBox = ({ className = '' }) => (
  <div className={`bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse ${className}`} />
);

/**
 * Loading skeleton for the analytics dashboard.
 * Supported in both light and dark modes.
 */
const LoadingSkeleton = () => (
  <div className="space-y-6">
    {/* Filter bar skeleton */}
    <SkeletonBox className="h-12 w-full rounded-xl" />

    {/* KPI Cards */}
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 space-y-3 shadow-sm">
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <SkeletonBox className="h-3 w-24" />
              <SkeletonBox className="h-7 w-16" />
            </div>
            <SkeletonBox className="h-10 w-10 rounded-xl" />
          </div>
          <SkeletonBox className="h-3 w-20" />
        </div>
      ))}
    </div>

    {/* Charts row 1 */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {[0, 1].map((i) => (
        <div key={i} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 space-y-4 shadow-sm">
          <SkeletonBox className="h-5 w-40" />
          <SkeletonBox className="h-3 w-56" />
          <SkeletonBox className="h-52 w-full" />
        </div>
      ))}
    </div>

    {/* Charts row 2 */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {[0, 1].map((i) => (
        <div key={i} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 space-y-4 shadow-sm">
          <SkeletonBox className="h-5 w-40" />
          <SkeletonBox className="h-3 w-56" />
          <SkeletonBox className="h-52 w-full" />
        </div>
      ))}
    </div>
  </div>
);

export default memo(LoadingSkeleton);
