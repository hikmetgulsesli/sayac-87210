import { useState } from 'react';
import { CounterProvider } from './store/CounterContext';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { CounterPage } from './pages/CounterPage';
import { HistoryPage } from './pages/HistoryPage';
import { SettingsPage } from './pages/SettingsPage';
import type { TabId } from './types/counter';

function AppContent() {
  const [activeTab, setActiveTab] = useState<TabId>('counter');

  const handleHistoryClick = () => setActiveTab('history');
  const handleSettingsClick = () => setActiveTab('settings');

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface-dim)]">
      <Header onHistoryClick={handleHistoryClick} onSettingsClick={handleSettingsClick} />
      
      {activeTab === 'counter' && <CounterPage />}
      {activeTab === 'history' && <HistoryPage />}
      {activeTab === 'settings' && <SettingsPage />}
      
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default function App() {
  return (
    <CounterProvider>
      <AppContent />
    </CounterProvider>
  );
}
