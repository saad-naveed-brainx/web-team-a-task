import React, { useState } from 'react';
import BriefInputForm from './components/BriefInputForm';
import AmbiguityResolutionForm from './components/AmbiguityResolutionForm';
import TaskListDisplay from './components/TaskListDisplay';
import { submitBrief, resolveAmbiguities } from './api/briefService';
import './App.css'; // Assuming you have some basic styling

type AppState = 'input' | 'processing' | 'resolving' | 'displaying_tasks' | 'error';

function App() {
  const [appState, setAppState] = useState<AppState>('input');
  const [briefId, setBriefId] = useState<string>('');
  const [ambiguities, setAmbiguities] = useState<string[]>([]);
  const [tasks, setTasks] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleBriefSubmit = async (briefText: string) => {
    setAppState('processing');
    setError(null);
    try {
      const response = await submitBrief(briefText);
      setBriefId(response.briefId);

      if (response.ambiguities && response.ambiguities.length > 0) {
        setAmbiguities(response.ambiguities);
        setAppState('resolving');
      } else if (response.tasks && response.tasks.length > 0) {
        setTasks(response.tasks);
        setAppState('displaying_tasks');
      } else {
        setError('Received an unexpected response from the server.');
        setAppState('error');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setAppState('error');
    }
  };

  const handleResolveAmbiguities = async (resolutions: { ambiguity: string; clarification: string }[]) => {
    if (!briefId) {
      setError('No active brief to resolve ambiguities for.');
      setAppState('error');
      return;
    }

    setAppState('processing');
    setError(null);
    try {
      const response = await resolveAmbiguities(briefId, resolutions);

      if (response.ambiguities && response.ambiguities.length > 0) {
        setAmbiguities(response.ambiguities);
        setAppState('resolving');
      } else if (response.tasks && response.tasks.length > 0) {
        setTasks(response.tasks);
        setAppState('displaying_tasks');
      } else {
        setError('Received an unexpected response from the server after resolving ambiguities.');
        setAppState('error');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred during ambiguity resolution.');
      setAppState('error');
    }
  };

  const renderContent = () => {
    switch (appState) {
      case 'input':
        return <BriefInputForm onSubmit={handleBriefSubmit} loading={appState === 'processing'} />;
      case 'processing':
        return <p>Processing your brief, please wait...</p>;
      case 'resolving':
        return <AmbiguityResolutionForm briefId={briefId} ambiguities={ambiguities} onSubmitResolutions={handleResolveAmbiguities} loading={appState === 'processing'} />;
      case 'displaying_tasks':
        return <TaskListDisplay briefId={briefId} tasks={tasks} />;
      case 'error':
        return (
          <div>
            <p style={{ color: 'red' }}>Error: {error}</p>
            <button onClick={() => setAppState('input')}>Try Again</button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="App">
      <h1>AI-Powered Task Converter</h1>
      {renderContent()}
    </div>
  );
}

export default App;
