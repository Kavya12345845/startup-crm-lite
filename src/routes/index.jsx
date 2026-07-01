import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

// Lazy loading the page components for better performance (code splitting)
const Dashboard = React.lazy(() => import('../pages/Dashboard'));
const Leads = React.lazy(() => import('../pages/Leads'));
const Analytics = React.lazy(() => import('../pages/Analytics'));
const NotFound = React.lazy(() => import('../pages/NotFound'));

// Global fallback loader shown while chunks are being fetched
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[80vh]">
    <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
  </div>
);

// AppRoutes component holds all the route definitions
const AppRoutes = () => {
  return (
    // Suspense wraps the lazy-loaded components to provide a fallback UI
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Define paths and their corresponding components */}
        <Route path="/" element={<Dashboard />} />
        <Route path="/leads" element={<Leads />} />
        <Route path="/analytics" element={<Analytics />} />
        
        {/* Catch-all route for 404 Not Found page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
