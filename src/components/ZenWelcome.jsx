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
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.value = frequency;
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 1);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
    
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
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gray-900 overflow-hidden"
      onClick={handleStartAudio}
    >
      <AnimatePresence>
        <motion.div
          key={currentBg}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url(${backgrounds[currentBg]})` }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-black bg-opacity-40 z-10" />

      <div className="relative z-20 flex flex-col items-center text-center w-full px-4">
        
        {/* Breathing Animation */}
        <div className="relative flex items-center justify-center w-32 h-32 mb-12">
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full bg-white opacity-20"
          />
          <div className="absolute w-16 h-16 rounded-full bg-white opacity-40"></div>
          <p className="text-white font-medium tracking-widest uppercase text-sm z-20">
            {audioEnabled ? breathePhase : "Breathe"}
          </p>
        </div>

        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-5xl font-bold text-white mb-4 tracking-tight drop-shadow-md"
        >
          AatralAI
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 1 }}
          className="h-16 flex items-center justify-center"
        >
          <p className="text-xl text-gray-200 font-light drop-shadow">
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
              className="mt-12 px-8 py-3 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-md border border-white border-opacity-30 text-white rounded-full transition-colors"
            >
              Begin Your Check-in
            </motion.button>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
