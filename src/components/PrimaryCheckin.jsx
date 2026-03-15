import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const colorScale = [
  'bg-red-500 hover:bg-red-400',       // 1
  'bg-orange-500 hover:bg-orange-400', // 2
  'bg-amber-500 hover:bg-amber-400',   // 3
  'bg-yellow-500 hover:bg-yellow-400', // 4
  'bg-yellow-400 hover:bg-yellow-300', // 5
  'bg-lime-500 hover:bg-lime-400',     // 6
  'bg-green-500 hover:bg-green-400',   // 7
  'bg-emerald-500 hover:bg-emerald-400',// 8
  'bg-teal-500 hover:bg-teal-400',     // 9
  'bg-cyan-500 hover:bg-cyan-400'      // 10
];

export default function PrimaryCheckin({ onComplete }) {
  const [attributes, setAttributes] = useState({
    mood: null,
    physical: null,
    emotional: null,
    social: null
  });

  const handleSelect = (key, value) => {
    setAttributes(prev => ({ ...prev, [key]: value }));
  };

  const isComplete = Object.values(attributes).every(v => v !== null);

  const RatingRow = ({ title, attrKey, labels }) => (
    <div className="mb-8">
      <div className="flex justify-between text-sm font-medium text-slate-300 mb-3">
        <span>{title}</span>
      </div>
      <div className="flex justify-between gap-1 mt-2">
        {Array.from({ length: 10 }).map((_, i) => {
          const val = i + 1;
          const isSelected = attributes[attrKey] === val;
          return (
            <button
              key={val}
              type="button"
              onClick={() => handleSelect(attrKey, val)}
              className={`flex-1 h-10 md:h-12 rounded text-white font-bold text-sm border-2 transition-all 
                ${colorScale[i]} 
                ${isSelected ? 'opacity-100 scale-110 border-white shadow-[0_0_10px_currentColor] z-10' : 'opacity-40 border-transparent hover:opacity-80'}`}
            >
              {val}
            </button>
          );
        })}
      </div>
      <div className="flex justify-between text-xs text-slate-500 mt-2">
        <span className="w-1/4 text-left">{labels[0]}</span>
        <span className="w-1/4 text-center">{labels[1]}</span>
        <span className="w-1/4 text-center">{labels[2]}</span>
        <span className="w-1/4 text-right">{labels[3]}</span>
      </div>
    </div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto space-y-8"
    >
      <section className="bg-slate-800 p-6 md:p-8 rounded-2xl shadow-xl border border-slate-700">
        <h2 className="text-xl font-semibold mb-6 flex items-center text-white">
          <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center mr-3">
            <span className="text-indigo-400 font-bold">1</span>
          </div>
          Daily Core Check-in
        </h2>
        
        <form onSubmit={(e) => { e.preventDefault(); if (isComplete) onComplete(attributes); }}>
          <RatingRow 
            title="Mood" 
            attrKey="mood" 
            labels={['Very Low', 'Below Avg', 'Above Avg', 'Excellent']} 
          />
          <RatingRow 
            title="Physical Energy" 
            attrKey="physical" 
            labels={['Exhausted', 'Lethargic', 'Active', 'Energetic']} 
          />
          <RatingRow 
            title="Emotional Balance" 
            attrKey="emotional" 
            labels={['Distressed', 'Unsettled', 'Stable', 'Calm']} 
          />
          <RatingRow 
            title="Social Connection" 
            attrKey="social" 
            labels={['Isolated', 'Disconnected', 'Engaged', 'Connected']} 
          />

          <motion.button 
            type="submit" 
            disabled={!isComplete}
            whileHover={isComplete ? { scale: 1.02 } : {}}
            whileTap={isComplete ? { scale: 0.98 } : {}}
            className={`w-full py-4 px-4 flex items-center justify-center font-bold rounded-xl shadow-lg transition-all
              ${isComplete 
                ? 'bg-gradient-to-r from-indigo-500 to-emerald-400 text-white cursor-pointer hover:shadow-indigo-500/25 cursor-pointer' 
                : 'bg-slate-700 text-slate-400 cursor-not-allowed opacity-50'}`}
          >
            Calculate Initial Score
            {isComplete && <ChevronRight className="ml-2 w-5 h-5" />}
          </motion.button>
        </form>
      </section>
    </motion.div>
  );
}
