import React from 'react';
import { Link } from 'react-router-dom';

/**
 * 404 Not Found page — shown for unmatched routes.
 */
const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 text-center bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
      <h1 className="text-8xl font-black text-slate-200 dark:text-slate-700 mb-4 transition-colors duration-200 select-none">
        404
      </h1>
      <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-3 transition-colors duration-200">
        Page Not Found
      </h2>
      <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-md transition-colors duration-200">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors duration-200 shadow-md shadow-blue-500/20 hover:shadow-lg"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;
