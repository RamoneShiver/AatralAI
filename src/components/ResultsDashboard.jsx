import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Activity, CalendarDays, Compass } from 'lucide-react';

export default function ResultsDashboard({ score, analysis, suggestions, plans }) {
  
  const getScoreColor = (s) => {
    if (s >= 80) return 'text-emerald-400 border-emerald-400 shadow-emerald-400/50';
    if (s >= 60) return 'text-blue-400 border-blue-400 shadow-blue-400/50';
    if (s >= 40) return 'text-yellow-400 border-yellow-400 shadow-yellow-400/50';
    return 'text-red-400 border-red-400 shadow-red-400/50';
  };

  const scoreClass = getScoreColor(score);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-8 pb-12"
    >
      {/* Top Banner: Score & Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-xl flex flex-col items-center justify-center text-center col-span-1">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-6">Aatral Score</h3>
          <div className={`relative flex items-center justify-center w-40 h-40 rounded-full border-4 ${scoreClass} shadow-[0_0_20px_var(--tw-shadow-color)] transition-all`}>
            <span className="text-6xl font-black">{score}</span>
          </div>
        </div>

        <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-xl col-span-1 md:col-span-2 flex flex-col justify-center">
           <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-4 flex items-center">
             <Activity className="w-4 h-4 mr-2" /> Context Analysis
           </h3>
           <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-slate-700 pb-3">
                  <span className="text-slate-400">Calculated State</span>
                  <span className="font-bold text-white bg-white/10 px-3 py-1 rounded-full text-sm">{analysis.state}</span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-700 pb-3">
                  <span className="text-slate-400">Propensity</span>
                  <span className="font-bold text-slate-200">{analysis.propensity}</span>
              </div>
              <div className="pt-2">
                  <span className="block text-slate-400 text-xs uppercase mb-2">Key Insight</span>
                  <p className="text-sm text-slate-300 bg-slate-900/50 p-4 rounded-xl border border-slate-700/50 leading-relaxed">
                    {analysis.thoughtAnalysis}
                  </p>
              </div>
           </div>
        </div>
      </div>

      {/* Actionable Steps */}
      <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-xl">
        <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
          <Compass className="w-5 h-5 mr-3 text-indigo-400" />
          Smart Suggestions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {suggestions.map((suggestion, i) => (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              key={i} 
              className="p-4 bg-slate-900/50 border border-slate-700 rounded-2xl flex items-start"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 mr-3 flex-shrink-0" />
              <span className="text-slate-300 text-sm leading-relaxed">{suggestion}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-indigo-500 to-cyan-400" />
          <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-widest mb-6 flex items-center">
            <CalendarDays className="w-4 h-4 mr-2" /> Today's Flow
          </h3>
          <ul className="space-y-6">
              <li>
                  <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block mb-1">Morning</span>
                  <p className="text-slate-200 text-sm">{plans.daily.morning}</p>
              </li>
              <li>
                  <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block mb-1">Afternoon</span>
                  <p className="text-slate-200 text-sm">{plans.daily.afternoon}</p>
              </li>
              <li>
                  <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block mb-1">Evening</span>
                  <p className="text-slate-200 text-sm">{plans.daily.evening}</p>
              </li>
          </ul>
        </div>

        <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-xl relative overflow-hidden">
           <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-emerald-500 to-teal-400" />
           <h3 className="text-sm font-semibold text-emerald-400 uppercase tracking-widest mb-6">Weekly Objectives</h3>
           
           <div className="mb-6 pb-6 border-b border-slate-700">
               <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block mb-2">Focus Target</span>
               <p className="text-lg font-medium text-white">{plans.weekly.focus}</p>
           </div>
           
           <ul className="space-y-4">
              {plans.weekly.activities.map((activity, i) => (
                <li key={i} className="text-sm text-slate-300 flex items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-3 shadow-[0_0_8px_theme(colors.emerald.500)]" />
                  {activity}
                </li>
              ))}
           </ul>
        </div>
      </div>

    </motion.div>
  );
}
