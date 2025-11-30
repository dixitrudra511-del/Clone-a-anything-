import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import CloneStudio from './components/CloneStudio';
import { AppState } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LANDING);
  const [initialPrompt, setInitialPrompt] = useState('');

  const handleStart = (prompt: string) => {
    setInitialPrompt(prompt);
    setAppState(AppState.STUDIO);
  };

  const handleBack = () => {
    setAppState(AppState.LANDING);
    setInitialPrompt('');
  };

  return (
    <div className="font-sans antialiased">
      {appState === AppState.LANDING && (
        <LandingPage onStart={handleStart} />
      )}
      
      {appState === AppState.STUDIO && (
        <CloneStudio 
          initialPrompt={initialPrompt} 
          onBack={handleBack} 
        />
      )}
    </div>
  );
};

export default App;