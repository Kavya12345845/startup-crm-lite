import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { LeadProvider } from './context/LeadContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';

const root = document.documentElement;
const savedTheme = window.localStorage.getItem('startup-crm-theme');
if (savedTheme !== null) {
  root.classList.toggle('dark', savedTheme === 'true');
} else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
  root.classList.add('dark');
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <LeadProvider>
          <App />
        </LeadProvider>
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>
);
