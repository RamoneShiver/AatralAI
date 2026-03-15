import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Compass, CalendarDays, Zap, ShieldCheck } from 'lucide-react';

export default function UnifiedResults({ data, onReset }) {
  const { score, analysis, suggestions, plans } = data;
  
  const getScoreColor = (s) => {
    if (s >= 80) return 'from-emerald-400 to-teal-400 text-emerald-900';
    if (s >= 60) return 'from-blue-400 to-indigo-400 text-blue-900';
    if (s >= 40) return 'from-amber-400 to-orange-400 text-amber-900';
    return 'from-rose-400 to-pink-400 text-rose-900';
  };

  const scoreGradient = getScoreColor(score);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full max-w-6xl mx-auto space-y-6 relative z-10"
    >
      {/* Top Header */}
      <div className="flex justify-between items-center bg-white/60 backdrop-blur-xl border border-white/60 shadow-sm rounded-full py-3 px-6 mb-6">
         <button onClick={onReset} className="flex items-center text-slate-500 hover:text-slate-800 font-medium transition-colors">
            <ArrowLeft className="w-5 h-5 mr-2" /> Back gently
         </button>
         <span className="text-sm font-semibold text-slate-800 tracking-widest uppercase opacity-50">
           Personal Synthesis
         </span>
         <div className="w-24"></div> {/* Spacer for centering */}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* SCORE CARD (Span 4) */}
        <div className="col-span-1 lg:col-span-4 bg-white/90 backdrop-blur-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2.5rem] p-8 md:p-12 flex flex-col items-center justify-center text-center">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">Aatral Vitality Score</h3>
          <motion.div 
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}
            className={`w-56 h-56 rounded-full bg-gradient-to-br ${scoreGradient} p-1 shadow-[0_0_40px_rgba(0,0,0,0.1)]`}
          >
            <div className="w-full h-full bg-white rounded-full flex flex-col items-center justify-center relative overflow-hidden">
               <div className={`absolute bottom-0 w-full h-1/2 bg-gradient-to-t ${scoreGradient} opacity-10`} />
               <span className="text-7xl font-bold tracking-tighter text-slate-800">{score}</span>
               <span className="text-sm font-bold text-slate-400 mt-1 uppercase tracking-widest">/ 100</span>
            </div>
          </motion.div>
          <div className="mt-8">
              <span className={`inline-flex items-center font-bold px-6 py-3 rounded-full text-sm bg-gradient-to-r ${scoreGradient} text-white shadow-md`}>
                {analysis.state} Stage
              </span>
          </div>
        </div>

        {/* ALGORITHMIC INSIGHT & SUGGESTIONS (Span 8) */}
        <div className="col-span-1 lg:col-span-8 flex flex-col gap-6">
           
           {/* Insight Panel */}
           <div className="bg-white/90 backdrop-blur-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2.5rem] p-8 md:p-10 flex-1">
               <div className="flex items-center mb-6">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center mr-4">
                     <Zap className="w-5 h-5 text-indigo-500" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 border-b-2 border-indigo-100 pb-1">AI Compass Reflection</h3>
               </div>
               
               <p className="text-lg text-slate-600 leading-relaxed font-medium mb-6">
                 Based on the energy you shared today, I sense a propensity towards <span className="text-indigo-600 font-bold">{analysis.propensity}</span>. 
               </p>

               <div className="bg-slate-50 border border-slate-100 p-6 rounded-[1.5rem] relative">
                  <span className="absolute -top-3 left-6 bg-white px-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sentiment Detected</span>
                  <p className="text-slate-500 italic font-serif text-lg leading-relaxed">
                    "{analysis.thoughtAnalysis}"
                  </p>
               </div>
           </div>

           {/* Quick Actions List */}
           <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2.5rem] p-8 md:p-10">
              <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
                <ShieldCheck className="w-5 h-5 mr-3 text-emerald-500" /> Loving Suggestions Just For You
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {suggestions.map((suggestion, i) => (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + (i * 0.1) }}
                    key={i} 
                    className="p-5 bg-white shadow-sm border border-emerald-100/50 rounded-2xl flex items-start"
                  >
                    <div className="w-2 h-2 mt-2 rounded-full bg-emerald-400 mr-4 flex-shrink-0" />
                    <span className="text-slate-700 font-medium text-sm leading-relaxed">{suggestion}</span>
                  </motion.div>
                ))}
              </div>
           </div>

        </div>
      </div>

      {/* TAILORED PLANS */}
      <div className="bg-white/90 backdrop-blur-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[3rem] p-8 md:p-12 overflow-hidden relative">
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-100 rounded-full blur-[100px] opacity-40 mix-blend-multiply pointer-events-none" />
         
         <div className="text-center mb-12 relative z-10">
            <h3 className="text-3xl font-bold text-slate-800 mb-2">Your Tailored Flow</h3>
            <p className="text-slate-500 font-medium">Small ripples create massive waves. Take it one step at a time.</p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
            {/* Daily */}
            <div className="space-y-6">
               <h4 className="flex items-center font-bold text-pink-500 uppercase tracking-widest text-sm mb-6 border-b border-pink-100 pb-2">
                  <CalendarDays className="w-4 h-4 mr-2" /> Today's Rhythm
               </h4>
               <ul className="space-y-4">
                  {[
                    { label: 'Morning Awakening', text: plans.daily.morning },
                    { label: 'Mid-Day Pivot', text: plans.daily.afternoon },
                    { label: 'Evening Wind-Down', text: plans.daily.evening }
                  ].map(time => (
                     <li key={time.label} className="bg-slate-50/80 border border-slate-100 p-5 rounded-2xl transition-all hover:bg-white hover:shadow-md cursor-default">
                        <span className="text-[10px] text-pink-400 font-bold uppercase tracking-widest block mb-1">{time.label}</span>
                        <p className="text-slate-700 text-sm font-semibold leading-relaxed">{time.text}</p>
                     </li>
                  ))}
               </ul>
            </div>

            {/* Weekly */}
            <div className="space-y-6">
               <h4 className="flex items-center font-bold text-cyan-500 uppercase tracking-widest text-sm mb-6 border-b border-cyan-100 pb-2">
                  <Compass className="w-4 h-4 mr-2" /> Weekly Trajectory
               </h4>

               <div className="mb-8 bg-cyan-50/50 p-6 rounded-2xl border border-cyan-100">
                   <span className="text-[10px] text-cyan-600 font-bold uppercase tracking-widest block mb-2">Core Intention</span>
                   <p className="text-lg font-bold text-slate-800 leading-snug">{plans.weekly.focus}</p>
               </div>
               
               <ul className="space-y-3">
                  {plans.weekly.activities.map((activity, i) => (
                    <li key={i} className="text-sm text-slate-700 font-medium flex items-center bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                      <div className="w-2 h-2 rounded-full bg-cyan-400 mr-4 shadow-[0_0_8px_theme(colors.cyan.400)]" />
                      {activity}
                    </li>
                  ))}
               </ul>
            </div>
         </div>
      </div>

    </motion.div>
  );
}
