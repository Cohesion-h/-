import React, { useState } from 'react';
import UnifiedLanding from './components/UnifiedLanding';
import HistoricalForensics from './components/HistoricalForensics';

export default function App() {
  const [view, setView] = useState<'landing' | 'forensics'>('landing');

  return (
    <div className="min-h-screen bg-brand-bg transition-colors duration-500">
      {view === 'landing' && (
        <UnifiedLanding onSelectWing={() => setView('forensics')} />
      )}
      
      {view === 'forensics' && (
        <HistoricalForensics onBack={() => setView('landing')} />
      )}
    </div>
  );
}
