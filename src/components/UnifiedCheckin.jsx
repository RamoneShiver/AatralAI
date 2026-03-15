import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Heart, Sparkles, Moon, Activity, 
  Coffee, Users, BrainCircuit
} from 'lucide-react';

const WORKOUT_TYPES = ['Yoga', 'Cardio', 'Weights', 'Rest'];
const DIET_TYPES = ['Nourishing', 'Heavy', 'Light', 'Fast Food'];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning, Ram.';
  if (h < 17) return 'Good afternoon, Ram.';
  return 'Good evening, Ram.';
}

export default function UnifiedCheckin({ onComplete }) {
  // --- STATE ---
  const [core, setCore] = useState({ mood: 5, physical: 5, emotional: 5, social: 5 });
  const [thoughtDump, setThoughtDump] = useState('');
  const [secondary, setSecondary] = useState({
    sleep: 7,
    workHours: 8,
    workout: { type: 'Rest', duration: 0 },
    painLevel: { score: 1 },
    diet: { type: 'Nourishing' },
    social: [],
    moodKeywords: [],
    triggers: [],
    support: []
  });

  const handleComplete = (e) => {
    e.preventDefault();
    onComplete({ core, thoughtDump, secondary });
  };

  const updateCore = (key, val) => setCore(p => ({ ...p, [key]: Number(val) }));
  const updateSec = (key, val) => setSecondary(p => ({ ...p, [key]: val }));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full max-w-6xl mx-auto"
    >
      <form onSubmit={handleComplete} className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        
        {/* ---> LEFT COLUMN (Span 8) <--- */}
        <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* The Safe Space Card */}
            <div className="bg-white/80 backdrop-blur-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-pink-100 mix-blend-multiply rounded-full blur-3xl opacity-50 group-hover:opacity-70 transition-opacity" />
                
                <h2 className="text-3xl md:text-4xl font-semibold text-slate-800 tracking-tight mb-2">
                  {getGreeting()}
                </h2>
                <p className="text-slate-500 text-lg mb-8 font-medium">
                  I'm so glad you're here. Let's take a gentle moment together. Pour your heart out—I'm listening just to you.
                </p>

                <div className="relative">
                  <textarea 
                     rows="5"
                     placeholder="How are you really feeling today? There are no wrong answers..."
                     value={thoughtDump}
                     onChange={(e) => setThoughtDump(e.target.value)}
                     className="w-full bg-white/50 border border-slate-200/50 rounded-[1.5rem] p-6 text-slate-700 placeholder-slate-400 focus:ring-4 focus:ring-pink-100 focus:border-pink-200 focus:bg-white outline-none resize-none transition-all shadow-sm text-lg"
                  />
                  <div className="absolute bottom-4 right-4 flex items-center text-pink-400 opacity-60">
                     <Heart className="w-5 h-5 mr-2" />
                     <span className="text-sm font-semibold">Safe Space</span>
                  </div>
                </div>
                <p className="mt-3 text-xs text-slate-400 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 mr-1.5 text-slate-300 flex-shrink-0"><path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z" clipRule="evenodd" /></svg>
                  Don't worry. All your thoughts are privately and securely stored and managed.
                </p>
            </div>

            {/* Core Resonance Sliders */}
            <div className="bg-white/80 backdrop-blur-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2.5rem] p-8 md:p-12">
               <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-semibold text-slate-800 flex items-center">
                    <Sparkles className="mr-3 w-6 h-6 text-amber-400" /> Inner Harmony
                  </h3>
                  <span className="text-sm font-medium text-slate-400">Slide to adjust</span>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
                 {[
                   { label: 'Overall Mood', key: 'mood', color: 'accent-pink-500', bg: 'bg-pink-100' },
                   { label: 'Physical Energy', key: 'physical', color: 'accent-orange-500', bg: 'bg-orange-100' },
                   { label: 'Emotional Balance', key: 'emotional', color: 'accent-emerald-500', bg: 'bg-emerald-100' },
                   { label: 'Social Battery', key: 'social', color: 'accent-cyan-500', bg: 'bg-cyan-100' },
                 ].map(attr => (
                   <div key={attr.key} className="relative">
                      <div className="flex justify-between items-end mb-3">
                         <span className="font-semibold text-slate-700 text-sm tracking-wide">{attr.label}</span>
                         <span className={`text-sm font-bold w-8 h-8 flex items-center justify-center rounded-full ${attr.bg} text-slate-700`}>
                           {core[attr.key]}
                         </span>
                      </div>
                      <input 
                        type="range" min="1" max="10" step="1"
                        value={core[attr.key]}
                        onChange={(e) => updateCore(attr.key, e.target.value)}
                        className={`w-full h-3 bg-slate-100 rounded-lg appearance-none cursor-pointer ${attr.color} shadow-inner`}
                      />
                   </div>
                 ))}
               </div>
            </div>
        </div>

        {/* ---> RIGHT COLUMN (Span 4) <--- */}
        <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Sleep Summary (Card Style) */}
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2.5rem] p-8 flex flex-col justify-center items-center text-center">
               <Moon className="w-10 h-10 text-indigo-400 mb-4" />
               <h4 className="text-slate-600 font-medium mb-1 tracking-wide">Sleep Quality</h4>
               <div className="flex items-baseline justify-center mb-6">
                  <span className="text-5xl font-bold text-indigo-900 tracking-tighter">{secondary.sleep}</span>
                  <span className="text-lg font-medium text-indigo-400 ml-1">hrs</span>
               </div>
               <input type="range" min="0" max="14" step="0.5" value={secondary.sleep} onChange={e => updateSec('sleep', parseFloat(e.target.value))}
                  className="w-full h-2 bg-indigo-200/50 rounded-lg appearance-none accent-indigo-500 cursor-pointer" />
            </div>

            {/* Daily Context (Diet & Workout & Work) */}
            <div className="bg-white/80 backdrop-blur-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2.5rem] p-8 flex-1">
                <h4 className="text-indigo-900 font-semibold mb-6 flex items-center">
                   <Coffee className="w-5 h-5 mr-3 text-amber-500" /> Daily Care
                </h4>

                <div className="space-y-6">
                   {/* Movement */}
                   <div>
                     <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-3">Movement</span>
                     <div className="flex flex-wrap gap-2">
                       {WORKOUT_TYPES.map(t => (
                         <button key={t} type="button" onClick={() => updateSec('workout', {...secondary.workout, type: t})}
                          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                            secondary.workout.type === t ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20' : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-200'
                          }`}>
                           {t}
                         </button>
                       ))}
                     </div>
                   </div>

                   {/* Nourishment */}
                   <div>
                     <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-3">Nourishment</span>
                     <div className="flex flex-wrap gap-2">
                       {DIET_TYPES.map(t => (
                         <button key={t} type="button" onClick={() => updateSec('diet', {...secondary.diet, type: t})}
                          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                            secondary.diet.type === t ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20' : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-200'
                          }`}>
                           {t}
                         </button>
                       ))}
                     </div>
                   </div>

                   {/* Work Hours minimal input */}
                   <div className="pt-2">
                     <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Work Hours</span>
                        <span className="font-bold text-slate-600">{secondary.workHours}h</span>
                     </div>
                     <input type="range" min="0" max="16" step="0.5" value={secondary.workHours} onChange={e => updateSec('workHours', parseFloat(e.target.value))}
                        className="w-full h-2 bg-slate-100 rounded-lg appearance-none accent-slate-400" />
                   </div>
                </div>
            </div>

            {/* Glowing Submit Button */}
            <motion.button 
               whileHover={{ scale: 1.02 }}
               whileTap={{ scale: 0.98 }}
               type="submit"
               className="w-full bg-slate-900 text-white rounded-[2rem] p-6 shadow-xl shadow-slate-900/20 flex flex-col items-center justify-center transition-all hover:bg-slate-800"
            >
               <span className="text-lg font-bold tracking-wide flex items-center">
                 Review My Day <BrainCircuit className="ml-2 w-5 h-5 opacity-80" />
               </span>
               <span className="text-xs text-slate-400 font-medium mt-1">Generate your personalized care plan</span>
            </motion.button>

        </div>
      </form>
    </motion.div>
  );
}
