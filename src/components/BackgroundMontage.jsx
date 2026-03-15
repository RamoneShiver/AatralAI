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
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-sky-50">
      <AnimatePresence>
        <motion.div
          key={currentBg}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.8, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 3, ease: "easeInOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${backgrounds[currentBg]})` }}
        />
      </AnimatePresence>
      
      {/* 
        A very light, bright, and sage-like frosted glass overlay.
        This ensures text readability while preserving the "sunny" positive aesthetics.
      */}
      <div className="absolute inset-0 bg-white/60 backdrop-blur-[40px]" />
      
      {/* Subtle organic light bloom effect to make it feel warm and motherly */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-yellow-300/30 mix-blend-multiply rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-20 -right-20 w-80 h-80 bg-orange-300/20 mix-blend-multiply rounded-full blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl max-h-4xl bg-blue-200/20 mix-blend-multiply rounded-full blur-[120px]" />
    </div>
  );
}
