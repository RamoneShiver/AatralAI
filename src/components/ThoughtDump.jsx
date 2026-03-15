import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, ArrowRight } from 'lucide-react';

export default function ThoughtDump({ score, onComplete }) {
  const [thoughts, setThoughts] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (thoughts.trim()) {
      onComplete(thoughts.trim());
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-2xl mx-auto space-y-6"
    >
      {/* Score Context Banner */}
      <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4 flex items-center justify-between">
        <span className="text-slate-300 text-sm">Initial Aatral Score Calculated:</span>
        <span className="text-2xl font-black text-indigo-400">{score}</span>
      </div>

      <section className="bg-slate-800 p-6 md:p-8 rounded-2xl shadow-xl border border-slate-700">
        <h2 className="text-xl font-semibold mb-2 flex items-center text-white">
          <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center mr-3">
            <span className="text-emerald-400 font-bold">2</span>
          </div>
          Mind Dump
        </h2>
        <p className="text-sm text-slate-400 mb-6 pl-11">
          Pour your thoughts out. Don't worry about structure or grammar. Just let it flow.
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <MessageSquare className="absolute top-4 left-4 text-slate-500 w-5 h-5" />
            <textarea 
              rows="6" 
              value={thoughts}
              onChange={(e) => setThoughts(e.target.value)}
              className="w-full bg-slate-900/.5 text-slate-200 border border-slate-600 rounded-xl p-4 pl-12 
                         focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all 
                         scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-800 outline-none resize-none" 
              placeholder="What's on your mind right now?"
            />
          </div>
          <motion.button 
            type="submit" 
            disabled={!thoughts.trim()}
            whileHover={thoughts.trim() ? { scale: 1.02 } : {}}
            whileTap={thoughts.trim() ? { scale: 0.98 } : {}}
            className={`w-full py-4 px-4 flex items-center justify-center font-bold rounded-xl shadow-lg transition-all
              ${thoughts.trim() 
                ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-white cursor-pointer hover:shadow-emerald-500/25' 
                : 'bg-slate-700 text-slate-400 cursor-not-allowed opacity-50'}`}
          >
            Process & Proceed
            {thoughts.trim() && <ArrowRight className="ml-2 w-5 h-5" />}
          </motion.button>
        </form>
      </section>
    </motion.div>
  );
}
