import React, { useState, useRef, useEffect } from 'react';
import ZenWelcome from './components/ZenWelcome';
import UnifiedCheckin from './components/UnifiedCheckin';
import UnifiedResults from './components/UnifiedResults';
import BackgroundMontage from './components/BackgroundMontage';
import { calculateAatralScore, analyzeStateAndPropensity, getSmartSuggestions, generatePlans } from './logic/coreLogic';

function App() {
  const [phase, setPhase] = useState('ZEN'); // ZEN, CHECKIN, RESULTS
  const [resultsData, setResultsData] = useState(null);
  const audioCtxRef = useRef(null);

  // Background Chime Logic for "Sage-like" feel during Checkin/Results
  const playPulse = () => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    // 432Hz - Healing frequency base (Golden ratio)
    osc.type = 'sine';
    osc.frequency.setValueAtTime(432, ctx.currentTime);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 3); // very soft, almost subliminal
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 10);
    
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 10);
  };

  useEffect(() => {
    let interval;
    if (phase !== 'ZEN' && audioCtxRef.current) {
       interval = setInterval(playPulse, 10000);
    }
    return () => clearInterval(interval);
  }, [phase]);

  const handleInteractionStart = () => {
    if (phase === 'ZEN') return; // Zen handles its own audio init
    if (!audioCtxRef.current) {
       const Ctx = window.AudioContext || window.webkitAudioContext;
       audioCtxRef.current = new Ctx();
       playPulse();
    }
  };

  const handleCompleteCheckin = (data) => {
    const { core, thoughtDump, secondary } = data;
    
    const score = calculateAatralScore(core);
    const analysis = analyzeStateAndPropensity(score, thoughtDump, secondary);
    const suggestions = getSmartSuggestions(analysis.state, secondary);
    const plans = generatePlans(suggestions, secondary);

    setResultsData({ score, analysis, suggestions, plans });
    setPhase('RESULTS');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setResultsData(null);
    setPhase('CHECKIN');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div 
      className="relative min-h-screen text-slate-800 font-sans overflow-x-hidden selection:bg-indigo-500/20"
      onClick={handleInteractionStart} // Initialize audio on first click anywhere
    >
      <BackgroundMontage />
      
      {phase !== 'ZEN' && (
        <header className="relative z-20 w-full pt-8 pb-4 flex justify-between items-center max-w-[1200px] mx-auto px-6 pointer-events-none">
           <div className="flex flex-col">
             <h1 className="text-2xl font-semibold tracking-tight text-slate-900 drop-shadow-sm flex items-center">
               <span className="text-teal-600 mr-2 border border-teal-200 bg-teal-50 rounded-lg p-1">
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                 </svg>
               </span>
               AatralAI
             </h1>
             <span className="text-sm font-medium text-slate-500 mt-1 drop-shadow-sm">Your Personal Oasis</span>
           </div>
        </header>
      )}

      <main className="relative z-10 w-full min-h-[calc(100vh-100px)] flex flex-col items-center justify-start px-4 sm:px-6 lg:px-8 pb-24">
        {phase === 'ZEN' && (
          <ZenWelcome onComplete={() => setPhase('CHECKIN')} />
        )}
        {phase === 'CHECKIN' && (
          <UnifiedCheckin onComplete={handleCompleteCheckin} />
        )}
        {phase === 'RESULTS' && (
          <UnifiedResults data={resultsData} onReset={handleReset} />
        )}
      </main>
    </div>
  );
}

export default App;
