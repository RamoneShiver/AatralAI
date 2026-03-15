import React, { useState, useEffect } from 'react';
import ZenWelcome from './components/ZenWelcome';
import PrimaryCheckin from './components/PrimaryCheckin';
import ThoughtDump from './components/ThoughtDump';
import SecondaryCheckin from './components/SecondaryCheckin';
import ResultsDashboard from './components/ResultsDashboard';
import { calculateAatralScore, analyzeStateAndPropensity, getSmartSuggestions, generatePlans } from './logic/coreLogic';

function App() {
  const [phase, setPhase] = useState('ZEN'); // ZEN, PRIMARY, THOUGHT, SECONDARY, RESULTS
  
  const [attributes, setAttributes] = useState({
    mood: null,
    physical: null,
    emotional: null,
    social: null
  });
  const [score, setScore] = useState(null);
  
  const [thoughtDump, setThoughtDump] = useState("");
  
  const [secondaryAttributes, setSecondaryAttributes] = useState({
    demographics: null,
    moodKeywords: [],
    workout: null,
    painLevel: null,
    diet: null,
    sleep: null,
    social: null,
    workHours: null,
    triggers: [],
    support: []
  });

  const [analysis, setAnalysis] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [plans, setPlans] = useState(null);

  const handleZenComplete = () => {
    setPhase('PRIMARY');
  };

  const handlePrimaryComplete = (primaryData) => {
    setAttributes(primaryData);
    const newScore = calculateAatralScore(primaryData);
    setScore(newScore);
    setPhase('THOUGHT');
  };

  const handleThoughtComplete = (text) => {
    setThoughtDump(text);
    setPhase('SECONDARY');
  };

  const handleSecondaryComplete = (secondaryData) => {
    setSecondaryAttributes(secondaryData);
    
    // Final Calculation combining everything
    const newAnalysis = analyzeStateAndPropensity(score, thoughtDump, secondaryData);
    setAnalysis(newAnalysis);
    
    const newSuggestions = getSmartSuggestions(newAnalysis.state, secondaryData);
    setSuggestions(newSuggestions);
    
    const newPlans = generatePlans(newSuggestions, secondaryData);
    setPlans(newPlans);

    setPhase('RESULTS');
  };

  return (
    <div className="bg-slate-900 text-gray-200 font-sans min-h-screen">
      {phase === 'ZEN' && <ZenWelcome onComplete={handleZenComplete} />}
      
      {phase !== 'ZEN' && (
        <header className="bg-slate-800 shadow-lg py-4 border-b border-slate-700">
          <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-emerald-400">
              AatralAI
            </h1>
            <nav>
              <span className="text-sm text-gray-400">v0.2 - Beta</span>
            </nav>
          </div>
        </header>
      )}

      <main className="max-w-6xl mx-auto px-4 py-8">
        {phase === 'PRIMARY' && <PrimaryCheckin onComplete={handlePrimaryComplete} />}
        {phase === 'THOUGHT' && <ThoughtDump score={score} onComplete={handleThoughtComplete} />}
        {phase === 'SECONDARY' && <SecondaryCheckin onComplete={handleSecondaryComplete} />}
        {phase === 'RESULTS' && (
          <ResultsDashboard 
            score={score} 
            analysis={analysis} 
            suggestions={suggestions} 
            plans={plans} 
          />
        )}
      </main>
    </div>
  );
}

export default App;
