import React from 'react';
import { createRoot } from 'react-dom/client';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import './styles/theme.css';

// Point d'entrée principal de l'application React
const App: React.FC = () => {
  return (
    <div className="app">
      <Sidebar />
      <main className="main-content">
        <Dashboard servers={[]} />
      </main>
    </div>
  );
};

// Initialisation de l'application
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('react-root');
  if (container) {
    const root = createRoot(container);
    root.render(<App />);
  }
});

export default App;
