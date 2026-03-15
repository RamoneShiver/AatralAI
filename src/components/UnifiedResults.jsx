import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Activity, CalendarDays, Compass, RotateCcw } from 'lucide-react';

export default function UnifiedResults({ data, onReset }) {
  const { score, analysis, suggestions, plans } = data;
  
  const getScoreColor = (s) => {
    if (s >= 80) return 'text-emerald-300 border-emerald-400/50 shadow-emerald-400/20';
    if (s >= 60) return 'text-blue-300 border-blue-400/50 shadow-blue-400/20';
    if (s >= 40) return 'text-amber-300 border-amber-400/50 shadow-amber-400/20';
    return 'text-rose-300 border-rose-400/50 shadow-rose-400/20';
  };

  const scoreClass = getScoreColor(score);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full max-w-5xl mx-auto space-y-8"
    >
      <div className="flex justify-between items-end mb-8 pl-4">
         <div>
            <h2 className="text-4xl font-light text-white drop-shadow-lg mb-2">Your Synthesis</h2>
            <p className="text-white/60 text-lg font-light">Based on your multivariant resonance input.</p>
         </div>
         <button onClick={onReset} className="flex items-center text-sm font-medium text-white/50 hover:text-white transition-colors">
            <RotateCcw className="w-4 h-4 mr-2" /> Start Over
         </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Score Card */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl flex flex-col items-center justify-center text-center col-span-1">
          <h3 className="text-xs font-bold text-white/50 uppercase tracking-widest mb-6">Aatral Score</h3>
          <motion.div 
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}
            className={`relative flex items-center justify-center w-48 h-48 rounded-full border-2 ${scoreClass} shadow-[0_0_30px_var(--tw-shadow-color)] bg-black/20`}
          >
            <span className="text-7xl font-light">{score}</span>
          </motion.div>
          <div className="mt-8">
              <span className="font-bold text-white tracking-widest uppercase text-sm border border-white/20 bg-white/5 px-4 py-2 rounded-full">
                {analysis.state}
              </span>
          </div>
        </div>

        {/* Context Analysis Insight */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl col-span-1 md:col-span-2 flex flex-col justify-center">
           <h3 className="text-xs font-bold text-white/50 uppercase tracking-widest mb-6 flex items-center">
             <Activity className="w-4 h-4 mr-2" /> Algorithmic Insight
           </h3>
           <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-white/10 pb-4">
                  <span className="text-white/60">Calculated Propensity</span>
                  <span className="font-medium text-white text-lg">{analysis.propensity}</span>
              </div>
              <div className="pt-2">
                  <span className="block text-white/40 text-xs uppercase mb-3">NLP Sentiment Extraction</span>
                  <p className="text-base text-white/80 bg-black/20 p-5 rounded-2xl border border-white/5 leading-relaxed font-light italic">
                    "{analysis.thoughtAnalysis}"
                  </p>
              </div>
           </div>
        </div>
      </div>

      {/* Actionable Steps */}
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl">
        <h3 className="text-sm font-bold text-white/50 uppercase tracking-widest mb-6 flex items-center">
          <Compass className="w-5 h-5 mr-3 text-indigo-300" /> Smart Suggestions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {suggestions.map((suggestion, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + (i * 0.1) }}
              key={i} 
              className="p-5 bg-black/20 border border-white/5 hover:border-white/20 rounded-2xl flex items-start transition-colors"
            >
              <CheckCircle2 className="w-5 h-5 text-indigo-400 mt-0.5 mr-4 flex-shrink-0" />
              <span className="text-white/80 text-sm leading-relaxed font-light">{suggestion}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-indigo-400 to-cyan-300 opacity-50 group-hover:opacity-100 transition-opacity" />
          <h3 className="text-xs font-bold text-indigo-300 uppercase tracking-widest mb-8 flex items-center">
            <CalendarDays className="w-4 h-4 mr-2" /> Today's Flow
          </h3>
          <ul className="space-y-6">
              {['morning', 'afternoon', 'evening'].map(time => (
                 <li key={time} className="bg-black/10 p-4 rounded-2xl border border-white/5">
                    <span className="text-[10px] text-indigo-200/50 font-bold uppercase tracking-wider block mb-2">{time}</span>
                    <p className="text-white/90 text-sm font-light leading-relaxed">{plans.daily[time]}</p>
                 </li>
              ))}
          </ul>
        </div>

        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl relative overflow-hidden group">
           <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-emerald-400 to-teal-300 opacity-50 group-hover:opacity-100 transition-opacity" />
           <h3 className="text-xs font-bold text-emerald-300 uppercase tracking-widest mb-8">Weekly Objectives</h3>
           
           <div className="mb-8 pb-8 border-b border-white/10">
               <span className="text-[10px] text-emerald-200/50 font-bold uppercase tracking-wider block mb-2">Focus Target</span>
               <p className="text-xl font-light text-white">{plans.weekly.focus}</p>
           </div>
           
           <ul className="space-y-4">
              {plans.weekly.activities.map((activity, i) => (
                <li key={i} className="text-sm text-white/80 flex items-center font-light bg-black/10 p-3 rounded-xl border border-white/5">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 mr-4 shadow-[0_0_8px_theme(colors.emerald.400)]" />
                  {activity}
                </li>
              ))}
           </ul>
        </div>
      </div>

    </motion.div>
  );
}
