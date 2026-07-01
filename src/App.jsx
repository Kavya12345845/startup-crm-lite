import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import AppRoutes from './routes';
import DarkModeToggle from './components/common/DarkModeToggle';

function App() {
  return (
    // BrowserRouter is the top-level routing component that wraps the entire application
    <BrowserRouter>
      {/* Main layout wrapper: Flex container to hold sidebar and main content side-by-side */}
      <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
        
        {/* Sidebar Component: Persistent navigation across all routes */}
        <Sidebar />
        
        {/* Main Content Area: Takes up remaining space (flex-1) */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
          {/* Header area */}
          <header className="h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-6 transition-colors duration-200">
            <h1 className="text-xl font-semibold text-slate-800 dark:text-white">Workspace</h1>
            <DarkModeToggle />
          </header>

          {/* Route Container: Where the lazy-loaded page components are rendered */}
          <div className="p-4">
            <AppRoutes />
          </div>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;
