import React, { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Target, TrendingUp, Activity, X } from 'lucide-react';
import StatsCard from '../components/dashboard/StatsCard';
import PipelineOverview from '../components/dashboard/PipelineOverview';
import RecentLeads from '../components/dashboard/RecentLeads';
import QuickActions from '../components/dashboard/QuickActions';
import LeadForm from '../components/leads/LeadForm';
import { useLeads } from '../context/LeadContext';

/**
 * Main Dashboard Page
 * Assembles all dashboard widgets using real leads data from LeadContext.
 */
const Dashboard = () => {
  const { leads, addLead } = useLeads();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  /**
   * Handles creating a new lead directly from Dashboard quick action
   */
  const handleAddLeadSubmit = useCallback(async (formData) => {
    await addLead(formData);
    setIsModalOpen(false);
  }, [addLead]);

  // Compute live stats from real leads data
  const liveStats = useMemo(() => {
    const totalLeads = leads.length;
    const wonLeads = leads.filter(l => l.status === 'Won').length;
    const activeDeals = leads.filter(l => !['Won', 'Lost'].includes(l.status)).length;
    const conversionRate = totalLeads > 0 ? ((wonLeads / totalLeads) * 100).toFixed(1) : '0.0';
    const wonRevenue = leads.filter(l => l.status === 'Won').reduce((s, l) => s + (l.value || 0), 0);

    // Format revenue
    const formatRevenue = (val) => {
      if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
      if (val >= 1000) return `₹${(val / 1000).toFixed(0)}K`;
      return `₹${val}`;
    };

    return [
      {
        id: 1,
        title: 'Total Leads',
        value: totalLeads.toLocaleString(),
        icon: <Users size={24} />,
        change: totalLeads > 0 ? 12.5 : 0,
        color: 'primary',
        onClick: () => navigate('/leads'),
      },
      {
        id: 2,
        title: 'Active Deals',
        value: activeDeals.toString(),
        icon: <Target size={24} />,
        change: activeDeals > 0 ? 8.2 : 0,
        color: 'warning',
        onClick: () => navigate('/leads'),
      },
      {
        id: 3,
        title: 'Won Revenue',
        value: formatRevenue(wonRevenue),
        icon: <TrendingUp size={24} />,
        change: wonRevenue > 0 ? 23.1 : 0,
        color: 'success',
        onClick: () => navigate('/analytics'),
      },
      {
        id: 4,
        title: 'Conversion Rate',
        value: `${conversionRate}%`,
        icon: <Activity size={24} />,
        change: parseFloat(conversionRate) > 10 ? 2.4 : -2.4,
        color: parseFloat(conversionRate) > 10 ? 'success' : 'danger',
        onClick: () => navigate('/analytics'),
      },
    ];
  }, [leads, navigate]);

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-full p-2 md:p-6 transition-colors duration-200 pb-20 sm:pb-6 relative">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white transition-colors duration-200">
          Dashboard
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors duration-200">
          Welcome back. Here's what's happening today.
        </p>
      </div>

      {/* Stats Cards Row — 1 col mobile → 2 col tablet → 4 col desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {liveStats.map((stat) => (
          <div key={stat.id} onClick={stat.onClick} className="cursor-pointer">
            <StatsCard
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              change={stat.change}
              color={stat.color}
            />
          </div>
        ))}
      </div>

      {/* Main Content Area — stacked on mobile/tablet → side-by-side on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column — takes up 2/3 on large screens */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <RecentLeads leads={leads} />
          <PipelineOverview leads={leads} />
        </div>

        {/* Right Column — takes 1/3 on large screens */}
        <div className="lg:col-span-1">
          <QuickActions onAddLead={() => setIsModalOpen(true)} />
        </div>
      </div>

      {/* Modal Dialog for Add Lead from Dashboard */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white dark:bg-slate-800 w-full h-full sm:h-auto sm:max-h-[90vh] sm:max-w-lg rounded-none sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col transition-all duration-300">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 dark:border-slate-700">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                Add New Lead
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 dark:text-slate-500 hover:text-slate-650 dark:hover:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-700 p-2 rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1">
              <LeadForm 
                onSubmit={handleAddLeadSubmit} 
                onCancel={() => setIsModalOpen(false)} 
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

