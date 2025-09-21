import { useState } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Marketplace from './pages/Marketplace';
import Community from './pages/Community';
import Profile from './pages/Profile';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'projects':
        return <Projects />;
      case 'marketplace':
        return <Marketplace />;
      case 'community':
        return <Community />;
      case 'profile':
        return <Profile />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="min-h-screen">
        {renderPage()}
      </main>
    </div>
  );
}