import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, BarChart2 } from 'lucide-react';

const Sidebar = () => {
  const navLinks = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Lead Management', path: '/leads', icon: <Users size={20} /> },
    { name: 'Analytics', path: '/analytics', icon: <BarChart2 size={20} /> },
  ];

  return (
    <aside className="w-64 bg-slate-900 dark:bg-slate-950 text-white min-h-screen flex flex-col shadow-xl transition-colors duration-200">
      {/* Sidebar Header */}
      <div className="h-16 flex items-center px-6 border-b border-slate-700 dark:border-slate-800 transition-colors duration-200">
        <h2 className="text-xl font-bold tracking-tight text-white">Startup CRM<span className="text-blue-500">Lite</span></h2>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 py-6 px-4 space-y-2">
        {navLinks.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                isActive
                  ? 'bg-blue-600 text-white font-medium'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white dark:hover:bg-slate-800'
              }`
            }
          >
            {link.icon}
            <span>{link.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-slate-800 dark:border-slate-800 text-sm text-slate-500 text-center transition-colors duration-200">
        &copy; 2026 CRM Lite
      </div>
    </aside>
  );
};

export default Sidebar;
