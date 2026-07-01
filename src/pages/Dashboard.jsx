import React from 'react';
import { Users, Target, DollarSign, Activity } from 'lucide-react';
import StatsCard from '../components/dashboard/StatsCard';
import PipelineOverview from '../components/dashboard/PipelineOverview';
import RecentLeads from '../components/dashboard/RecentLeads';
import QuickActions from '../components/dashboard/QuickActions';
import { useLeads } from '../context/LeadContext';

/**
 * Main Dashboard Page
 * Assembles all dashboard components and provides mock data.
 * 
 * @returns {JSX.Element}
 */
const Dashboard = () => {
  // Sample data for StatsCards
  const statsData = [
    {
      id: 1,
      title: 'Total Leads',
      value: '1,245',
      icon: <Users size={24} />,
      change: 12.5,
      color: 'primary',
    },
    {
      id: 2,
      title: 'Active Deals',
      value: '34',
      icon: <Target size={24} />,
      change: 8.2,
      color: 'warning',
    },
    {
      id: 3,
      title: 'Revenue (MTD)',
      value: '$45.2k',
      icon: <DollarSign size={24} />,
      change: 23.1,
      color: 'success',
    },
    {
      id: 4,
      title: 'Conversion Rate',
      value: '14.2%',
      icon: <Activity size={24} />,
      change: -2.4,
      color: 'danger',
    },
  ];

  // Consuming global leads state from Context
  const { leads } = useLeads();

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-full p-2 md:p-6 transition-colors duration-200">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white transition-colors duration-200">Dashboard</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors duration-200">Welcome back. Here's what's happening today.</p>
      </div>

      {/* Stats Cards Row (1 col mobile, 2 tablet, 4 desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsData.map((stat) => (
          <StatsCard 
            key={stat.id}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            change={stat.change}
            color={stat.color}
          />
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (takes up 2/3 space on large screens) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <RecentLeads leads={leads} />
          <PipelineOverview leads={leads} />
        </div>

        {/* Right Column (takes up 1/3 space on large screens) */}
        <div className="lg:col-span-1">
          <QuickActions />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
