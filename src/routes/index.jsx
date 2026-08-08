import React, { Suspense } from 'react';
import { Routes, Route, Navigate, Outlet, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import DarkModeToggle from '../components/common/DarkModeToggle';
import { LayoutDashboard, Users, BarChart2 } from 'lucide-react';

// Lazy load page components
const Dashboard = React.lazy(() => import('../pages/Dashboard'));
const Leads = React.lazy(() => import('../pages/Leads'));
const Analytics = React.lazy(() => import('../pages/Analytics'));
const Login = React.lazy(() => import('../pages/Login'));
const Register = React.lazy(() => import('../pages/Register'));
const NotFound = React.lazy(() => import('../pages/NotFound'));

// Loader spinner component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[80vh]">
    <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
  </div>
);

/**
 * Protected Layout Component
 * Restricts access to authenticated users. If authenticated, wraps pages inside the Sidebar and Header layouts.
 */
const ProtectedLayout = () => {
  const { isAuthenticated, isLoading, logout, user } = useAuth();

  // Show full screen spinner while checking session token on mount
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50 dark:bg-slate-900">
        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Redirect to login if user session is not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-200 font-sans">
      {/* Persisted left sidebar (hidden on mobile, collapsed on tablet, full on desktop) */}
      <Sidebar />

      {/* Main viewport (pb-16 pads the bottom navigation on mobile viewports) */}
      <main className="flex-1 flex flex-col min-h-screen overflow-x-hidden overflow-y-auto pb-16 md:pb-0 bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
        
        {/* Shared Top Navigation Header */}
        <header className="h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-6 transition-colors duration-200">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Workspace:</span>
            <span className="text-sm font-semibold text-slate-800 dark:text-white bg-slate-100 dark:bg-slate-700 px-2.5 py-1 rounded-md">
              {user?.name || 'Loading...'}
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            <DarkModeToggle />
            <button
              onClick={logout}
              className="text-xs font-semibold text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 bg-slate-50 hover:bg-red-50 dark:bg-slate-700 dark:hover:bg-red-950/20 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-600 transition-colors cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </header>

        {/* Content Outlet for children pages */}
        <div className="p-4 md:p-6 flex-1 bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
          <Outlet />
        </div>

        {/* Mobile Sticky Bottom Bar (visible only on mobile: flex md:hidden) */}
        <nav className="fixed bottom-0 inset-x-0 h-16 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex md:hidden items-center justify-around z-40 px-2 transition-colors duration-200 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex flex-col items-center justify-center flex-1 py-1.5 transition-colors duration-200 min-h-[44px] min-w-[44px] ${
                isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-350'
              }`
            }
          >
            <LayoutDashboard size={20} />
            <span className="text-[10px] mt-1 font-medium">Dashboard</span>
          </NavLink>

          <NavLink
            to="/leads"
            className={({ isActive }) =>
              `flex flex-col items-center justify-center flex-1 py-1.5 transition-colors duration-200 min-h-[44px] min-w-[44px] ${
                isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-350'
              }`
            }
          >
            <Users size={20} />
            <span className="text-[10px] mt-1 font-medium">Leads</span>
          </NavLink>

          <NavLink
            to="/analytics"
            className={({ isActive }) =>
              `flex flex-col items-center justify-center flex-1 py-1.5 transition-colors duration-200 min-h-[44px] min-w-[44px] ${
                isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-350'
              }`
            }
          >
            <BarChart2 size={20} />
            <span className="text-[10px] mt-1 font-medium">Analytics</span>
          </NavLink>

          {/* Theme Toggle item in mobile menu */}
          <div className="flex flex-col items-center justify-center flex-1 py-1.5 min-h-[44px] min-w-[44px]">
            <DarkModeToggle />
            <span className="text-[10px] mt-1 font-medium text-slate-500 dark:text-slate-400">Theme</span>
          </div>
        </nav>

      </main>
    </div>
  );
};

/**
 * Main routes configuration mapping path targets to pages.
 */
const AppRoutes = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        
        {/* Public Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Dashboard/CRM Routes */}
        <Route element={<ProtectedLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/analytics" element={<Analytics />} />
        </Route>

        {/* Catch-all 404 Route */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
export { AppRoutes };
