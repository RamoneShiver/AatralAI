import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const backgrounds = [
  '/assets/images/soothing_sunlight_1_1773562711345.png',
  '/assets/images/soothing_sunlight_2_1773562744339.png',
  '/assets/images/soothing_sunlight_3_1773562772342.png'
];

export default function ZenWelcome({ onComplete }) {
  const [currentBg, setCurrentBg] = useState(0);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [breathePhase, setBreathePhase] = useState("Inhale...");
  const [showButton, setShowButton] = useState(false);
  
  const audioCtxRef = useRef(null);

  useEffect(() => {
    const bgInterval = setInterval(() => {
      setCurrentBg(prev => (prev + 1) % backgrounds.length);
    }, 6000);
    return () => clearInterval(bgInterval);
  }, []);

  useEffect(() => {
    // Show button after caption animation
    const timer = setTimeout(() => setShowButton(true), 6000);
    return () => clearTimeout(timer);
  }, []);

  const playChime = (frequency, duration) => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.value = frequency;
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 1);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  };

  const handleStartAudio = () => {
    if (audioEnabled) return;
    setAudioEnabled(true);
    
    const Ctx = window.AudioContext || window.webkitAudioContext;
    audioCtxRef.current = new Ctx();
    
    playChime(396, 4); // Root
    
    let isFocusing = true;
    setInterval(() => {
      isFocusing = !isFocusing;
      if (isFocusing) {
        setBreathePhase("Inhale...");
        playChime(396, 4);
      } else {
        setBreathePhase("Exhale...");
        playChime(285, 4);
      }
    }, 4000);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-sky-50 overflow-hidden"
      onClick={handleStartAudio}
    >
      <AnimatePresence>
        <motion.div
          key={currentBg}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url(${backgrounds[currentBg]})` }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-white/40 backdrop-blur-[10px] z-10" />

      <div className="relative z-20 flex flex-col items-center text-center w-full px-4 text-slate-800">
        
        {/* Breathing Animation */}
        <div className="relative flex items-center justify-center w-32 h-32 mb-12">
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full bg-emerald-200 mix-blend-multiply"
          />
          <div className="absolute w-16 h-16 rounded-full bg-teal-200 opacity-60 mix-blend-multiply"></div>
          <p className="font-semibold tracking-widest uppercase text-sm z-20 text-slate-700">
            {audioEnabled ? breathePhase : "Breathe"}
          </p>
        </div>

        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-5xl font-bold mb-4 tracking-tight text-slate-800 shadow-sm"
        >
          AatralAI
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 1 }}
          className="h-16 flex items-center justify-center max-w-lg"
        >
          <p className="text-xl text-slate-600 font-medium">
            Getting better. One step. One breath. One moment at time. Everyday.
          </p>
        </motion.div>

        <AnimatePresence>
          {showButton && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation(); // prevent re-triggering audio context logic unnecessarily
                onComplete();
              }}
              className="mt-12 px-10 py-4 bg-white/80 hover:bg-white backdrop-blur-md border border-white shadow-[0_8px_30px_rgb(0,0,0,0.08)] text-slate-800 font-bold rounded-full transition-all"
            >
              Begin Your Check-in
            </motion.button>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
