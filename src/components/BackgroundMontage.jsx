import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const backgrounds = [
  '/assets/images/soothing_sunlight_1_1773562711345.png',
  '/assets/images/soothing_sunlight_2_1773562744339.png',
  '/assets/images/soothing_sunlight_3_1773562772342.png'
];

export default function BackgroundMontage() {
  const [currentBg, setCurrentBg] = useState(0);

  useEffect(() => {
    const bgInterval = setInterval(() => {
      setCurrentBg(prev => (prev + 1) % backgrounds.length);
    }, 8000); // 8 seconds per image
    return () => clearInterval(bgInterval);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-slate-900">
      <AnimatePresence>
        <motion.div
          key={currentBg}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 3, ease: "easeInOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${backgrounds[currentBg]})` }}
        />
      </AnimatePresence>
      
      {/* 
        A delicate semi-transparent overlay to ensure text readability 
        while preserving the "sunny, sage-like" positive aesthetics 
      */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/20 to-black/60 backdrop-blur-[2px]" />
      
      {/* Subtle organic light bloom effect */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-yellow-200/20 mix-blend-overlay rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 -right-20 w-80 h-80 bg-orange-300/10 mix-blend-overlay rounded-full blur-3xl" />
    </div>
  );
}
