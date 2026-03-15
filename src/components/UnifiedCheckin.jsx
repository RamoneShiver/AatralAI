import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ChevronRight, Activity, Smile, Brain, 
  Users, MessageSquare, Moon, Zap, 
  AlertTriangle, Salad, Briefcase
} from 'lucide-react';

const WORKOUT_TYPES = ['Yoga', 'Cardio', 'Weights', 'Rest'];
const DIET_TYPES = ['Balanced', 'High Protein', 'Keto', 'Vegan', 'Fast Food'];
const SOCIAL_TYPES = ['In Person', 'Video Call', 'Audio', 'Text', 'None'];

export default function UnifiedCheckin({ onComplete }) {
  // --- STATE ---
  const [core, setCore] = useState({ mood: 5, physical: 5, emotional: 5, social: 5 });
  const [thoughtDump, setThoughtDump] = useState('');
  const [secondary, setSecondary] = useState({
    sleep: 7,
    workHours: 8,
    workout: { type: 'Rest', duration: 0 },
    painLevel: { score: 1 },
    diet: { type: 'Balanced' },
    social: [],
    moodKeywords: [],
    triggers: [],
    support: []
  });

  const [triggerInput, setTriggerInput] = useState('');
  const [supportInput, setSupportInput] = useState('');

  // --- HANDLers ---
  const handleComplete = (e) => {
    e.preventDefault();
    onComplete({ core, thoughtDump, secondary });
  };

  const updateCore = (key, val) => setCore(p => ({ ...p, [key]: Number(val) }));
  const updateSec = (key, val) => setSecondary(p => ({ ...p, [key]: val }));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full max-w-4xl mx-auto"
    >
      <form onSubmit={handleComplete} className="space-y-8">
        
        {/* Intro Text */}
        <div className="text-center mb-12">
           <h2 className="text-4xl font-light text-white drop-shadow-lg mb-2">How is your energy today?</h2>
           <p className="text-white/60 text-lg font-light">Take a deep breath and gently sync your state.</p>
        </div>

        {/* CONTAINER: Glassmorphic Panel */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-[2rem] p-6 md:p-10 text-white space-y-12">
           
           {/* Section 1: Core State */}
           <section>
              <h3 className="text-xl font-medium mb-6 flex items-center text-white/90">
                <Brain className="mr-3 w-5 h-5 opacity-70" /> Core Frequencies
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 {[
                   { label: 'Mood', key: 'mood', icon: Smile, colors: 'accent-pink-500' },
                   { label: 'Physical Energy', key: 'physical', icon: Zap, colors: 'accent-orange-500' },
                   { label: 'Emotional Balance', key: 'emotional', icon: Activity, colors: 'accent-emerald-500' },
                   { label: 'Social Connection', key: 'social', icon: Users, colors: 'accent-cyan-500' },
                 ].map(attr => (
                   <div key={attr.key} className="space-y-3 bg-black/20 p-5 rounded-2xl border border-white/5">
                      <div className="flex justify-between items-center text-sm font-medium text-white/80">
                         <span className="flex items-center"><attr.icon className="w-4 h-4 mr-2 opacity-50"/> {attr.label}</span>
                         <span className="text-xl font-bold">{core[attr.key]}</span>
                      </div>
                      <input 
                        type="range" min="1" max="10" step="1"
                        value={core[attr.key]}
                        onChange={(e) => updateCore(attr.key, e.target.value)}
                        className={`w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer ${attr.colors}`}
                      />
                      <div className="flex justify-between text-[10px] text-white/40 uppercase tracking-widest">
                         <span>Low</span>
                         <span>High</span>
                      </div>
                   </div>
                 ))}
              </div>
           </section>

           {/* Section 2: Mind Dump */}
           <section>
              <h3 className="text-xl font-medium mb-4 flex items-center text-white/90">
                <MessageSquare className="mr-3 w-5 h-5 opacity-70" /> Free-Flowing Thoughts
              </h3>
              <p className="text-sm text-white/50 mb-4 pl-8">Pour out whatever is on your mind. We analyze the sentiment to tailor your day.</p>
              <textarea 
                 rows="4"
                 placeholder="I feel..."
                 value={thoughtDump}
                 onChange={(e) => setThoughtDump(e.target.value)}
                 className="w-full bg-black/20 border border-white/10 rounded-2xl p-5 text-white placeholder-white/30 focus:ring-2 focus:ring-white/30 outline-none resize-none transition-all"
              />
           </section>

           {/* Section 3: Contextual Layers (Secondary) */}
           <section>
              <h3 className="text-xl font-medium mb-6 flex items-center text-white/90">
                <Activity className="mr-3 w-5 h-5 opacity-70" /> Contextual Layers
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 
                 {/* Sleep & Work */}
                 <div className="space-y-6 bg-black/20 p-6 rounded-2xl border border-white/5">
                    <div>
                      <label className="flex items-center justify-between text-sm text-white/70 mb-3">
                         <span className="flex items-center"><Moon className="w-4 h-4 mr-2"/> Sleep (Hours)</span>
                         <span className="font-bold text-indigo-300">{secondary.sleep}h</span>
                      </label>
                      <input type="range" min="0" max="16" step="0.5" value={secondary.sleep} onChange={e => updateSec('sleep', parseFloat(e.target.value))}
                        className="w-full h-1.5 bg-white/10 rounded-lg appearance-none accent-indigo-400" />
                    </div>
                    <div>
                      <label className="flex items-center justify-between text-sm text-white/70 mb-3">
                         <span className="flex items-center"><Briefcase className="w-4 h-4 mr-2"/> Work (Hours)</span>
                         <span className="font-bold text-amber-300">{secondary.workHours}h</span>
                      </label>
                      <input type="range" min="0" max="18" step="0.5" value={secondary.workHours} onChange={e => updateSec('workHours', parseFloat(e.target.value))}
                        className="w-full h-1.5 bg-white/10 rounded-lg appearance-none accent-amber-400" />
                    </div>
                 </div>

                 {/* Workout & Diet Buttons */}
                 <div className="space-y-6 bg-black/20 p-6 rounded-2xl border border-white/5">
                    <div>
                       <span className="text-sm text-white/70 mb-3 block flex items-center"><Zap className="w-4 h-4 mr-2"/> Movement</span>
                       <div className="flex flex-wrap gap-2">
                         {WORKOUT_TYPES.map(t => (
                           <button key={t} type="button" onClick={() => updateSec('workout', {...secondary.workout, type: t})}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors
                              ${secondary.workout.type === t ? 'bg-orange-500/30 border-orange-400 text-orange-200' : 'border-white/20 text-white/50 hover:bg-white/5'}`}>
                             {t}
                           </button>
                         ))}
                       </div>
                    </div>
                    <div>
                       <span className="text-sm text-white/70 mb-3 block flex items-center"><Salad className="w-4 h-4 mr-2"/> Diet Quality</span>
                       <div className="flex flex-wrap gap-2">
                         {DIET_TYPES.map(t => (
                           <button key={t} type="button" onClick={() => updateSec('diet', {...secondary.diet, type: t})}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors
                              ${secondary.diet.type === t ? 'bg-emerald-500/30 border-emerald-400 text-emerald-200' : 'border-white/20 text-white/50 hover:bg-white/5'}`}>
                             {t}
                           </button>
                         ))}
                       </div>
                    </div>
                 </div>

                 {/* Social Toggle */}
                 <div className="bg-black/20 p-6 rounded-2xl border border-white/5 md:col-span-2">
                     <span className="text-sm text-white/70 mb-3 block flex items-center"><Users className="w-4 h-4 mr-2"/> Social Interactions</span>
                     <div className="flex flex-wrap gap-2">
                         {SOCIAL_TYPES.map(t => {
                           const isSel = secondary.social.includes(t);
                           return (
                             <button key={t} type="button" onClick={() => {
                               const arr = isSel ? secondary.social.filter(x => x !== t) : [...secondary.social, t];
                               updateSec('social', arr);
                             }}
                              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors
                                ${isSel ? 'bg-cyan-500/30 border-cyan-400 text-cyan-200' : 'border-white/20 text-white/50 hover:bg-white/5'}`}>
                               {t}
                             </button>
                           )
                         })}
                     </div>
                 </div>
              </div>

           </section>

           {/* Submit Button */}
           <div className="pt-8 border-t border-white/10 flex justify-end">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="px-8 py-4 bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 rounded-full font-bold text-white shadow-[0_0_20px_rgba(255,255,255,0.1)] flex items-center transition-all"
              >
                Synthesize My State <ChevronRight className="ml-2 w-5 h-5" />
              </motion.button>
           </div>
           
        </div>
      </form>
    </motion.div>
  );
}
