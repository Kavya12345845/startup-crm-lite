import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes';

/**
 * Main application component. Sets up top-level BrowserRouter routing
 * and renders the AppRoutes structure.
 */
function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
