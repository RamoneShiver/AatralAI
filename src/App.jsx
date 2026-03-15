import React, { useState, useRef, useEffect } from 'react';
import UnifiedCheckin from './components/UnifiedCheckin';
import UnifiedResults from './components/UnifiedResults';
import BackgroundMontage from './components/BackgroundMontage';
import { calculateAatralScore, analyzeStateAndPropensity, getSmartSuggestions, generatePlans } from './logic/coreLogic';

function App() {
  const [phase, setPhase] = useState('CHECKIN'); // CHECKIN, RESULTS
  const [resultsData, setResultsData] = useState(null);
  const audioCtxRef = useRef(null);

  // Background Chime Logic for "Sage-like" feel during Checkin
  const playPulse = () => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    // 432Hz - Healing frequency base
    osc.type = 'sine';
    osc.frequency.setValueAtTime(432, ctx.currentTime);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 2); // very soft
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 8);
    
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 8);
  };

  useEffect(() => {
    let interval;
    if (phase === 'CHECKIN' && audioCtxRef.current) {
       interval = setInterval(playPulse, 8000);
    }
    return () => clearInterval(interval);
  }, [phase]);

  const handleInteractionStart = () => {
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
      className="relative min-h-screen text-gray-100 font-sans overflow-x-hidden selection:bg-white/30"
      onClick={handleInteractionStart} // Initialize audio on first click anywhere
    >
      <BackgroundMontage />
      
      {/* Minimal Header */}
      <header className="relative z-20 w-full pt-8 pb-4 flex justify-center pointer-events-none">
         <h1 className="text-3xl font-light tracking-widest text-white/90 drop-shadow-md">
           AATRAL<span className="font-bold">AI</span>
         </h1>
      </header>

      <main className="relative z-10 w-full min-h-[calc(100vh-100px)] flex flex-col items-center justify-start px-4 pb-24">
        {phase === 'CHECKIN' ? (
          <UnifiedCheckin onComplete={handleCompleteCheckin} />
        ) : (
          <UnifiedResults data={resultsData} onReset={handleReset} />
        )}
      </main>
    </div>
  );
}

export default App;
