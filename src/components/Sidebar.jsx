import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, BarChart2 } from 'lucide-react';

/**
 * Sidebar component supporting three responsive states:
 * - Mobile: Hidden (uses bottom bar navigation instead)
 * - Tablet: Collapsed left sidebar (icon only, w-20)
 * - Desktop: Full expanded left sidebar (icon + text labels, w-64)
 */
const Sidebar = () => {
  const navLinks = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Leads', path: '/leads', icon: <Users size={20} /> },
    { name: 'Analytics', path: '/analytics', icon: <BarChart2 size={20} /> },
  ];

  return (
    <aside className="hidden md:flex md:w-20 lg:w-64 bg-white dark:bg-slate-800 text-slate-800 dark:text-white min-h-screen flex-col border-r border-slate-200 dark:border-slate-700 shadow-sm transition-colors duration-200">
      
      {/* Sidebar Header */}
      <div className="h-16 flex items-center justify-center lg:justify-start px-4 lg:px-6 border-b border-slate-200 dark:border-slate-700 transition-colors duration-200">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center">
          {/* Collapsed logo for tablets */}
          <span className="lg:hidden text-blue-600 dark:text-blue-500 text-2xl">C</span>
          {/* Full logo for desktops */}
          <span className="hidden lg:inline">
            Startup CRM<span className="text-blue-600 dark:text-blue-500">Lite</span>
          </span>
        </h2>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 py-6 px-3 lg:px-4 space-y-2">
        {navLinks.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            title={link.name} // Native tooltip on hover (helpful for tablet icon-only view)
            className={({ isActive }) =>
              `flex items-center justify-center lg:justify-start lg:space-x-3 px-3.5 lg:px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-blue-600 text-white font-medium shadow-md shadow-blue-500/20'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-700/60 dark:hover:text-white'
              }`
            }
          >
            {link.icon}
            {/* Show label text on desktop screens, hide on tablet */}
            <span className="hidden lg:inline text-sm tracking-wide">{link.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400 text-center transition-colors duration-200">
        <span className="lg:hidden">©</span>
        <span className="hidden lg:inline">&copy; 2026 CRM Lite</span>
      </div>
      
    </aside>
  );
};

export default Sidebar;
export { Sidebar };
