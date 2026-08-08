import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, BarChart2, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import DarkModeToggle from './common/DarkModeToggle';

/**
 * Sidebar component supporting three responsive states:
 * - Mobile: Hidden (uses bottom bar navigation instead)
 * - Tablet: Collapsed left sidebar (icon only, w-20)
 * - Desktop: Full expanded left sidebar (icon + text labels, w-64)
 * 
 * Includes integrated Theme selector so the user can see and change selected theme directly from the menu.
 */
const Sidebar = () => {
  const { isDarkMode, toggleTheme } = useTheme();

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

      {/* Theme Selector Section inside Menu */}
      <div className="p-3 lg:p-4 border-t border-slate-200 dark:border-slate-700">
        <div 
          onClick={toggleTheme}
          title={isDarkMode ? 'Current Theme: Dark (Click to change)' : 'Current Theme: Light (Click to change)'}
          className="flex items-center justify-center lg:justify-between px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700/50 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors duration-200 cursor-pointer"
        >
          <div className="flex items-center space-x-2.5">
            {isDarkMode ? (
              <Moon size={18} className="text-amber-300" />
            ) : (
              <Sun size={18} className="text-amber-500" />
            )}
            <span className="hidden lg:inline text-xs font-semibold text-slate-700 dark:text-slate-300">
              {isDarkMode ? 'Dark Theme' : 'Light Theme'}
            </span>
          </div>
          <div className="hidden lg:block">
            <DarkModeToggle />
          </div>
        </div>
      </div>

      {/* Sidebar Footer */}
      <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400 text-center transition-colors duration-200">
        <span className="lg:hidden">©</span>
        <span className="hidden lg:inline">&copy; 2026 CRM Lite</span>
      </div>
      
    </aside>
  );
};

export default Sidebar;
export { Sidebar };
