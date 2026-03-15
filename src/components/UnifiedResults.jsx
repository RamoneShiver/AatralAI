import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Zap, ChevronDown, 
  CheckCircle2, Info, Target, Clock, 
  CalendarDays, Compass, BarChart3
} from 'lucide-react';
import CalendarProgress from './CalendarProgress';

const CATEGORY_STYLES = {
  'Recovery':         { bg: 'bg-indigo-50',  border: 'border-indigo-100',  pill: 'bg-indigo-100 text-indigo-700',   dot: 'bg-indigo-400',  bar: 'from-indigo-400 to-blue-400',   icon: '😴' },
  'Boundaries':       { bg: 'bg-amber-50',   border: 'border-amber-100',   pill: 'bg-amber-100 text-amber-700',     dot: 'bg-amber-400',   bar: 'from-amber-400 to-orange-400',  icon: '⏰' },
  'Movement':         { bg: 'bg-emerald-50', border: 'border-emerald-100', pill: 'bg-emerald-100 text-emerald-700', dot: 'bg-emerald-400', bar: 'from-emerald-400 to-teal-400',  icon: '🏃' },
  'Nourishment':      { bg: 'bg-lime-50',    border: 'border-lime-100',    pill: 'bg-lime-100 text-lime-700',       dot: 'bg-lime-500',    bar: 'from-lime-400 to-emerald-400',  icon: '🥗' },
  'Connection':       { bg: 'bg-pink-50',    border: 'border-pink-100',    pill: 'bg-pink-100 text-pink-700',       dot: 'bg-pink-400',    bar: 'from-pink-400 to-rose-400',     icon: '🤝' },
  'Mind':             { bg: 'bg-violet-50',  border: 'border-violet-100',  pill: 'bg-violet-100 text-violet-700',   dot: 'bg-violet-400',  bar: 'from-violet-400 to-purple-400', icon: '🧠' },
  'Emotional Health': { bg: 'bg-rose-50',    border: 'border-rose-100',    pill: 'bg-rose-100 text-rose-700',       dot: 'bg-rose-400',    bar: 'from-rose-400 to-pink-400',     icon: '💙' },
  'Vitality':         { bg: 'bg-orange-50',  border: 'border-orange-100',  pill: 'bg-orange-100 text-orange-700',   dot: 'bg-orange-400',  bar: 'from-orange-400 to-amber-400',  icon: '⚡' },
  'Growth':           { bg: 'bg-teal-50',    border: 'border-teal-100',    pill: 'bg-teal-100 text-teal-700',       dot: 'bg-teal-400',    bar: 'from-teal-400 to-cyan-400',     icon: '🌱' },
};
const DEFAULT_STYLE = { bg: 'bg-slate-50', border: 'border-slate-100', pill: 'bg-slate-100 text-slate-600', dot: 'bg-slate-400', bar: 'from-slate-400 to-slate-500', icon: '✦' };

function InsightCard({ insight, index }) {
  const [open, setOpen] = useState(index === 0);
  const s = CATEGORY_STYLES[insight.category] || DEFAULT_STYLE;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 + index * 0.06 }}
      className={`${s.bg} ${s.border} border rounded-2xl overflow-hidden`}
    >
      <button onClick={() => setOpen(o => !o)} className="w-full flex justify-between items-center p-4 text-left">
        <div className="flex items-center">
          <span className="text-xl mr-3">{s.icon}</span>
          <div>
            <span className={`text-[9px] font-bold uppercase tracking-widest ${s.pill} px-2 py-0.5 rounded-full inline-block mb-0.5`}>{insight.category}</span>
            <h4 className="font-bold text-slate-800 text-sm leading-tight">{insight.title}</h4>
          </div>
        </div>
        <ChevronDown className={`w-4 h-4 text-slate-400 flex-shrink-0 ml-3 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }} className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-3">
              <p className="text-xs text-slate-600 leading-relaxed font-medium border-l-2 border-slate-200 pl-3">{insight.insight}</p>
              <div className="flex space-x-2 bg-white/70 rounded-xl p-3 border border-white">
                <Info className="w-3.5 h-3.5 text-slate-300 flex-shrink-0 mt-0.5" />
                <p className="text-slate-400 text-[11px] leading-relaxed italic">{insight.rationale}</p>
              </div>
              <div className="space-y-2">
                {insight.actions.map((action, ai) => (
                  <div key={ai} className="bg-white rounded-xl p-3 border border-white/80 shadow-sm flex items-start">
                    <span className={`text-[9px] font-bold uppercase tracking-widest ${s.pill} px-1.5 py-1 rounded-lg mr-3 flex-shrink-0 whitespace-nowrap`}>{action.label}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-700 text-xs font-semibold leading-relaxed">{action.action}</p>
                      {action.metric && (
                        <span className="flex items-center mt-1 text-[10px] text-slate-400 font-bold">
                          <Target className="w-2.5 h-2.5 mr-1" /> {action.metric}
                        </span>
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

// Compact Plan Card
function PlanSlot({ slot, icon, color }) {
  if (!slot) return null;
  return (
    <div className={`${color} rounded-2xl p-4`}>
      <div className="flex items-center mb-2">
        <span className="text-base mr-2">{icon}</span>
        <span className="text-[10px] font-bold text-white/80 uppercase tracking-widest">{slot.slot}</span>
      </div>
      <p className="text-white font-bold text-sm leading-snug mb-1">{slot.title}</p>
      <p className="text-white/80 text-xs leading-relaxed">{slot.action}</p>
      {slot.metric && (
        <span className="mt-2 flex items-center text-[10px] text-white/60 font-bold">
          <Target className="w-2.5 h-2.5 mr-1" />{slot.metric}
        </span>
      )}
    </div>
  );
}

export default function UnifiedResults({ data, onReset }) {
  if (!data) return null;
  const { score, state, narrative, insights = [], daily, weekly } = data;

  const getTheme = (s) => {
    if (s >= 80) return { gradient: 'from-emerald-400 to-teal-400', pill: 'bg-emerald-100 text-emerald-700', ring: 'ring-emerald-300' };
    if (s >= 60) return { gradient: 'from-blue-400 to-indigo-400', pill: 'bg-blue-100 text-blue-700', ring: 'ring-blue-300' };
    if (s >= 40) return { gradient: 'from-amber-400 to-orange-400', pill: 'bg-amber-100 text-amber-700', ring: 'ring-amber-300' };
    return { gradient: 'from-rose-400 to-pink-400', pill: 'bg-rose-100 text-rose-700', ring: 'ring-rose-300' };
  };
  const theme = getTheme(score);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full max-w-7xl mx-auto space-y-5 relative z-10"
    >
      {/* Nav */}
      <div className="flex justify-between items-center bg-white/70 backdrop-blur-xl border border-white/60 shadow-sm rounded-full py-2.5 px-5">
        <button onClick={onReset} className="flex items-center text-slate-500 hover:text-slate-800 font-semibold transition-colors text-sm">
          <ArrowLeft className="w-4 h-4 mr-1.5" /> New Entry
        </button>
        <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Personal Synthesis · Ram</span>
        <div className="w-20" />
      </div>

      {/* ── ABOVE FOLD: 3-column grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

        {/* Score Column (3) */}
        <div className="col-span-1 lg:col-span-3 bg-white/90 backdrop-blur-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2.5rem] p-6 flex flex-col items-center justify-center text-center">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Aatral Score</span>
          <motion.div
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.15 }}
            className={`w-36 h-36 rounded-full bg-gradient-to-br ${theme.gradient} p-1 shadow-[0_0_30px_rgba(0,0,0,0.08)] ring-4 ${theme.ring}`}
          >
            <div className="w-full h-full bg-white rounded-full flex flex-col items-center justify-center">
              <span className="text-5xl font-bold tracking-tighter text-slate-800">{score}</span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">/ 100</span>
            </div>
          </motion.div>
          <span className={`mt-4 inline-flex text-xs font-bold px-4 py-1.5 rounded-full ${theme.pill}`}>{state}</span>

          {/* micro bar chart */}
          {insights.length > 0 && (
            <div className="mt-5 w-full space-y-1.5">
              {insights.slice(0, 4).map((ins, i) => {
                const c = CATEGORY_STYLES[ins.category] || DEFAULT_STYLE;
                const w = Math.max(20, 100 - ins.priority * 18);
                return (
                  <div key={i} className="flex items-center">
                    <span className="text-[9px] text-slate-400 w-24 text-left truncate">{ins.category}</span>
                    <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden ml-2">
                      <motion.div
                        initial={{ width: 0 }} animate={{ width: `${w}%` }} transition={{ delay: 0.3 + i * 0.08 }}
                        className={`h-full rounded-full bg-gradient-to-r ${c.bar}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Narrative + Insights (5) */}
        <div className="col-span-1 lg:col-span-5 flex flex-col gap-4">
          {/* Narrative */}
          <div className="bg-white/90 backdrop-blur-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2rem] p-5">
            <div className="flex items-center mb-3">
              <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${theme.gradient} flex items-center justify-center mr-3`}>
                <Zap className="w-3.5 h-3.5 text-white" />
              </div>
              <h3 className="font-bold text-slate-800 text-sm">What Your Body & Mind Are Saying</h3>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">{narrative}</p>
          </div>

          {/* Insight Cards — compact scrollable */}
          <div className="flex-1 overflow-y-auto max-h-[500px] space-y-2 pr-0.5">
            {insights.length === 0 ? (
              <div className="bg-white/90 border border-white/60 rounded-2xl p-6 text-center text-slate-400">
                <CheckCircle2 className="w-10 h-10 mx-auto mb-3 text-emerald-300" />
                <p className="font-semibold text-sm">All signals look healthy today.</p>
              </div>
            ) : insights.map((ins, i) => <InsightCard key={i} insight={ins} index={i} />)}
          </div>
        </div>

        {/* Calendar + Leaderboard (4) */}
        <div className="col-span-1 lg:col-span-4">
          <CalendarProgress todayScore={score} insights={insights} />
        </div>
      </div>

      {/* ── PLAN SECTION: compact, visual, uses color-coded cards ── */}
      <div className="bg-white/90 backdrop-blur-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2.5rem] p-6 md:p-8">
        <div className="flex justify-between items-center mb-5">
          <h3 className="font-bold text-slate-800 text-lg">Your Personalized Flow</h3>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Built from your signals today</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Daily — 3 color cards in a row */}
          <div>
            <h4 className="flex items-center font-bold text-slate-500 uppercase tracking-widest text-[10px] mb-3 border-b border-slate-100 pb-2">
              <CalendarDays className="w-3 h-3 mr-2" /> Today's Rhythm
            </h4>
            <div className="grid grid-cols-3 gap-2">
              <PlanSlot slot={daily?.morning} icon="🌅" color="bg-pink-400" />
              <PlanSlot slot={daily?.afternoon} icon="☀️" color="bg-amber-400" />
              <PlanSlot slot={daily?.evening} icon="🌙" color="bg-indigo-500" />
            </div>
          </div>

          {/* Weekly */}
          <div>
            <h4 className="flex items-center font-bold text-slate-500 uppercase tracking-widest text-[10px] mb-3 border-b border-slate-100 pb-2">
              <Compass className="w-3 h-3 mr-2" /> Weekly Priorities
            </h4>
            <div className="bg-gradient-to-br from-cyan-50 to-teal-50 rounded-2xl p-4 border border-cyan-100 mb-3">
              <span className="text-[9px] text-cyan-600 font-bold uppercase tracking-widest block mb-1">Core Intention</span>
              <p className="text-slate-700 text-xs font-semibold leading-relaxed">{weekly?.focus}</p>
            </div>
            <ul className="space-y-1.5">
              {weekly?.activities?.slice(0, 4).map((act, i) => (
                <li key={i} className="flex items-start bg-slate-50 rounded-xl p-3 border border-slate-100">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 mr-2.5 flex-shrink-0" />
                  <div>
                    <span className="text-[9px] font-bold text-cyan-600 uppercase tracking-widest block">{act.category}</span>
                    <p className="text-slate-600 text-xs leading-snug">{act.activity}</p>
                    {act.metric && (
                      <span className="flex items-center text-[9px] text-slate-400 mt-0.5">
                        <BarChart3 className="w-2.5 h-2.5 mr-1" />{act.metric}
                      </span>
                    )}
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
