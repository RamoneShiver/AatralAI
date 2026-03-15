import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Compass, CalendarDays, Zap, ChevronDown, 
  CheckCircle2, Info, Target, Clock, BarChart3
} from 'lucide-react';

const CATEGORY_COLORS = {
  'Recovery':         { bg: 'bg-indigo-50',  border: 'border-indigo-100',  pill: 'bg-indigo-100 text-indigo-700',  dot: 'bg-indigo-400', bar: 'from-indigo-400 to-blue-400' },
  'Boundaries':       { bg: 'bg-amber-50',   border: 'border-amber-100',   pill: 'bg-amber-100 text-amber-700',    dot: 'bg-amber-400',  bar: 'from-amber-400 to-orange-400' },
  'Movement':         { bg: 'bg-emerald-50', border: 'border-emerald-100', pill: 'bg-emerald-100 text-emerald-700',dot: 'bg-emerald-400',bar: 'from-emerald-400 to-teal-400' },
  'Nourishment':      { bg: 'bg-lime-50',    border: 'border-lime-100',    pill: 'bg-lime-100 text-lime-700',      dot: 'bg-lime-500',   bar: 'from-lime-400 to-emerald-400' },
  'Connection':       { bg: 'bg-pink-50',    border: 'border-pink-100',    pill: 'bg-pink-100 text-pink-700',      dot: 'bg-pink-400',   bar: 'from-pink-400 to-rose-400' },
  'Mind':             { bg: 'bg-violet-50',  border: 'border-violet-100',  pill: 'bg-violet-100 text-violet-700',  dot: 'bg-violet-400', bar: 'from-violet-400 to-purple-400' },
  'Emotional Health': { bg: 'bg-rose-50',    border: 'border-rose-100',    pill: 'bg-rose-100 text-rose-700',      dot: 'bg-rose-400',   bar: 'from-rose-400 to-pink-400' },
  'Vitality':         { bg: 'bg-orange-50',  border: 'border-orange-100',  pill: 'bg-orange-100 text-orange-700',  dot: 'bg-orange-400', bar: 'from-orange-400 to-amber-400' },
  'Growth':           { bg: 'bg-teal-50',    border: 'border-teal-100',    pill: 'bg-teal-100 text-teal-700',      dot: 'bg-teal-400',   bar: 'from-teal-400 to-cyan-400' },
};
const DEFAULT_COLOR = { bg: 'bg-slate-50', border: 'border-slate-100', pill: 'bg-slate-100 text-slate-600', dot: 'bg-slate-400', bar: 'from-slate-400 to-slate-500' };

function InsightCard({ insight, index }) {
  const [open, setOpen] = useState(index === 0); // First card starts expanded
  const colors = CATEGORY_COLORS[insight.category] || DEFAULT_COLOR;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.08 }}
      className={`${colors.bg} ${colors.border} border rounded-[1.5rem] overflow-hidden`}
    >
      {/* Card Header */}
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex justify-between items-start p-6 text-left"
      >
        <div className="flex items-start">
          <div className={`w-2.5 h-2.5 rounded-full ${colors.dot} mt-2 mr-4 flex-shrink-0`} />
          <div>
            <span className={`text-[10px] font-bold uppercase tracking-widest ${colors.pill} px-2 py-0.5 rounded-full mb-2 inline-block`}>
              {insight.category}
            </span>
            <h4 className="font-bold text-slate-800 text-base leading-tight">{insight.title}</h4>
          </div>
        </div>
        <ChevronDown className={`w-5 h-5 text-slate-400 flex-shrink-0 ml-4 mt-1 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 space-y-4">
              {/* Insight Text */}
              <p className="text-slate-700 font-medium text-sm leading-relaxed pl-6 border-l-2 border-slate-200">
                {insight.insight}
              </p>

              {/* Rationale (Why) */}
              <div className="flex space-x-3 bg-white/70 rounded-xl p-4 border border-white">
                <Info className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                <p className="text-slate-500 text-xs leading-relaxed italic">{insight.rationale}</p>
              </div>

              {/* Actions */}
              <div className="space-y-3 pt-1">
                {insight.actions.map((action, ai) => (
                  <div key={ai} className="bg-white rounded-xl p-4 border border-white shadow-sm flex items-start">
                    <div className="flex-shrink-0 mr-4">
                      <span className={`text-[10px] font-bold uppercase tracking-widest ${colors.pill} px-2 py-1 rounded-lg block text-center`}>
                        {action.label}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-700 text-sm font-semibold leading-relaxed">{action.action}</p>
                      {action.metric && (
                        <div className="flex items-center mt-2 space-x-3">
                          <span className="flex items-center text-[10px] text-slate-400 font-bold uppercase">
                            <Target className="w-3 h-3 mr-1" /> {action.metric}
                          </span>
                          {action.trackable && (
                            <span className="flex items-center text-[10px] text-slate-400">
                              <Clock className="w-3 h-3 mr-1" /> {action.trackable}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function UnifiedResults({ data, onReset }) {
  if (!data) return null;
  const { score, state, narrative, insights = [], daily, weekly } = data;
  
  const getScoreTheme = (s) => {
    if (s >= 80) return { gradient: 'from-emerald-400 to-teal-400', text: 'text-emerald-600', pill: 'bg-emerald-100 text-emerald-700' };
    if (s >= 60) return { gradient: 'from-blue-400 to-indigo-400', text: 'text-blue-600', pill: 'bg-blue-100 text-blue-700' };
    if (s >= 40) return { gradient: 'from-amber-400 to-orange-400', text: 'text-amber-600', pill: 'bg-amber-100 text-amber-700' };
    return { gradient: 'from-rose-400 to-pink-400', text: 'text-rose-600', pill: 'bg-rose-100 text-rose-700' };
  };
  const theme = getScoreTheme(score);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full max-w-6xl mx-auto space-y-6 relative z-10"
    >
      {/* Nav Bar */}
      <div className="flex justify-between items-center bg-white/70 backdrop-blur-xl border border-white/60 shadow-sm rounded-full py-3 px-6">
         <button onClick={onReset} className="flex items-center text-slate-500 hover:text-slate-800 font-semibold transition-colors text-sm">
            <ArrowLeft className="w-4 h-4 mr-2" /> New Entry
         </button>
         <span className="text-xs font-bold text-slate-400 tracking-widest uppercase">Personal Synthesis</span>
         <div className="w-20" />
      </div>

      {/* ── HERO SECTION ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Score Card */}
        <div className="col-span-1 lg:col-span-4 bg-white/90 backdrop-blur-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2.5rem] p-8 flex flex-col items-center justify-center text-center">
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-8">Aatral Vitality Score</h3>
          <motion.div 
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}
            className={`w-48 h-48 rounded-full bg-gradient-to-br ${theme.gradient} p-1 shadow-[0_0_40px_rgba(0,0,0,0.08)]`}
          >
            <div className="w-full h-full bg-white rounded-full flex flex-col items-center justify-center">
               <span className="text-6xl font-bold tracking-tighter text-slate-800">{score}</span>
               <span className="text-sm font-semibold text-slate-400 uppercase tracking-widest">/ 100</span>
            </div>
          </motion.div>
          <span className={`mt-6 inline-flex items-center font-bold px-5 py-2 rounded-full text-sm ${theme.pill}`}>
            {state}
          </span>

          {/* Mini signal bars */}
          {insights.length > 0 && (
            <div className="mt-8 w-full space-y-2">
              <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest block mb-3">Focus Areas</span>
              {insights.slice(0, 4).map((insight, i) => {
                const c = CATEGORY_COLORS[insight.category] || DEFAULT_COLOR;
                return (
                  <div key={i} className="flex items-center">
                    <span className="text-[10px] text-slate-500 font-medium w-28 text-left truncate">{insight.category}</span>
                    <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden ml-2">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.max(20, 100 - (insight.priority * 20))}%` }}
                        transition={{ delay: 0.4 + i * 0.1 }}
                        className={`h-full rounded-full bg-gradient-to-r ${c.bar}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Narrative + Insights Column */}
        <div className="col-span-1 lg:col-span-8 flex flex-col gap-6">
          
          {/* Narrative Panel */}
          <div className="bg-white/90 backdrop-blur-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2.5rem] p-8">
            <div className="flex items-center mb-4">
              <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${theme.gradient} flex items-center justify-center mr-3`}>
                <Zap className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">What Your Body & Mind Are Saying</h3>
            </div>
            <p className="text-slate-600 leading-relaxed font-medium">{narrative}</p>
          </div>

          {/* Scrollable Insights */}
          <div className="flex-1 space-y-3 max-h-[600px] overflow-y-auto pr-1">
            {insights.length === 0 ? (
              <div className="bg-white/90 backdrop-blur-2xl border border-white/60 rounded-[2rem] p-8 text-center text-slate-400">
                <CheckCircle2 className="w-12 h-12 mx-auto mb-4 text-emerald-300" />
                <p className="font-semibold">All signals look healthy today.</p>
                <p className="text-sm mt-2">Keep doing what you are doing — consistency is your superpower.</p>
              </div>
            ) : (
              insights.map((insight, i) => (
                <InsightCard key={insight.id || i} insight={insight} index={i} />
              ))
            )}
          </div>

        </div>
      </div>

      {/* ── PLANS SECTION ── */}
      <div className="bg-white/90 backdrop-blur-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[3rem] p-8 md:p-12 overflow-hidden relative">
         <div className="absolute top-0 right-0 w-96 h-96 bg-pink-100 rounded-full blur-[100px] opacity-30 mix-blend-multiply pointer-events-none" />
         <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-100 rounded-full blur-[100px] opacity-30 mix-blend-multiply pointer-events-none" />

         <div className="text-center mb-10 relative z-10">
            <h3 className="text-3xl font-bold text-slate-800 mb-2">Your Personalized Flow</h3>
            <p className="text-slate-400 font-medium text-sm">Built from your specific signals today — not a template.</p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">

            {/* Daily Plan */}
            <div>
               <h4 className="flex items-center font-bold text-pink-500 uppercase tracking-widest text-xs mb-6 border-b border-pink-100 pb-2">
                  <CalendarDays className="w-3 h-3 mr-2" /> Today's Rhythm
               </h4>
               <ul className="space-y-4">
                 {daily && ['morning', 'afternoon', 'evening'].map(slot => {
                   const plan = daily[slot];
                   if (!plan) return null;
                   const c = CATEGORY_COLORS[plan.title] || DEFAULT_COLOR;
                   return (
                     <li key={slot} className="bg-slate-50/80 border border-slate-100 rounded-2xl p-5 hover:bg-white hover:shadow-md transition-all cursor-default">
                       <span className="text-[10px] text-pink-400 font-bold uppercase tracking-widest block mb-1">{plan.slot}</span>
                       <p className="text-slate-800 font-bold text-sm mb-1">{plan.title}</p>
                       <p className="text-slate-600 text-sm leading-relaxed">{plan.action}</p>
                       {plan.metric && (
                         <span className="mt-3 flex items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                           <Target className="w-3 h-3 mr-1" /> {plan.metric}
                         </span>
                       )}
                       {plan.rationale && (
                         <p className="mt-3 text-xs text-slate-400 italic border-t border-slate-100 pt-2 leading-relaxed">{plan.rationale}</p>
                       )}
                     </li>
                   );
                 })}
               </ul>
            </div>

            {/* Weekly Plan */}
            <div>
               <h4 className="flex items-center font-bold text-cyan-500 uppercase tracking-widest text-xs mb-6 border-b border-cyan-100 pb-2">
                  <Compass className="w-3 h-3 mr-2" /> Weekly Priorities
               </h4>

               <div className="mb-6 bg-cyan-50/60 p-5 rounded-2xl border border-cyan-100">
                   <span className="text-[10px] text-cyan-600 font-bold uppercase tracking-widest block mb-2">Core Weekly Intention</span>
                   <p className="text-slate-800 font-semibold text-sm leading-relaxed">{weekly?.focus}</p>
               </div>

               <ul className="space-y-3">
                 {weekly?.activities?.map((activity, i) => (
                   <li key={i} className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
                     <div className="flex items-start">
                       <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2 mr-3 flex-shrink-0" />
                       <div>
                         <span className="text-[10px] font-bold text-cyan-600 uppercase tracking-widest">{activity.category}</span>
                         <p className="text-slate-700 text-sm font-medium leading-relaxed">{activity.activity}</p>
                         {activity.metric && (
                           <div className="mt-2 flex items-center space-x-3">
                             <span className="text-[10px] text-slate-400 flex items-center font-bold uppercase">
                               <Target className="w-3 h-3 mr-1" /> {activity.metric}
                             </span>
                             {activity.trackable && (
                               <span className="text-[10px] text-slate-400 flex items-center">
                                 <BarChart3 className="w-3 h-3 mr-1" /> {activity.trackable}
                               </span>
                             )}
                           </div>
                         )}
                       </div>
                     </div>
                   </li>
                 ))}
               </ul>
            </div>
         </div>
      </div>

    </motion.div>
  );
}
