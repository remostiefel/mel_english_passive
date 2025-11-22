import React, { useState, useEffect } from 'react';
import TheorySection from './components/TheorySection';
import ExerciseSection from './components/ExerciseSection';
import ProgressHeader from './components/ProgressHeader';
import { exercises, inputExercises } from './data';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('theory');
  const [userName] = useState('Melvin');
  const [completedExercises, setCompletedExercises] = useState(() => {
    const saved = localStorage.getItem('englishPassiveProgress');
    return saved ? JSON.parse(saved) : [];
  });

  const totalExercises = exercises.length + inputExercises.length;

  useEffect(() => {
    localStorage.setItem('englishPassiveProgress', JSON.stringify(completedExercises));
  }, [completedExercises]);

  const handleExerciseComplete = (exerciseId, type) => {
    const uniqueId = `${type}-${exerciseId}`;
    if (!completedExercises.includes(uniqueId)) {
      setCompletedExercises(prev => [...prev, uniqueId]);
    }
  };

  return (
    <div className="app-container">
      <ProgressHeader
        userName={userName}
        progress={completedExercises.length}
        total={totalExercises}
      />

      <nav className="navbar">
        <div className="logo">🇬🇧 Passive Master</div>
        <div className="nav-links">
          <button
            className={activeTab === 'theory' ? 'active' : ''}
            onClick={() => setActiveTab('theory')}
          >
            Theorie
          </button>
          <button
            className={activeTab === 'mc' ? 'active' : ''}
            onClick={() => setActiveTab('mc')}
          >
            Multiple Choice
          </button>
          <button
            className={activeTab === 'input' ? 'active' : ''}
            onClick={() => setActiveTab('input')}
          >
            Schreibübungen
          </button>
        </div>
      </nav>

      <main className="main-content">
        {activeTab === 'theory' && <TheorySection />}
        {activeTab === 'mc' && (
          <ExerciseSection
            type="mc"
            onProgressUpdate={handleExerciseComplete}
            completedIds={completedExercises.filter(id => id.startsWith('mc-')).map(id => parseInt(id.split('-')[1]))}
          />
        )}
        {activeTab === 'input' && (
          <ExerciseSection
            type="input"
            onProgressUpdate={handleExerciseComplete}
            completedIds={completedExercises.filter(id => id.startsWith('input-')).map(id => parseInt(id.split('-')[1]))}
          />
        )}
      </main>

      <footer className="footer">
        <p>© 2024 English Passive Voice Trainer • Personalized for {userName}</p>
      </footer>
    </div>
  );
}

export default App;
