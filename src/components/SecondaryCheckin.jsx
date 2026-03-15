import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, ArrowLeft, ArrowRight,
  User, Activity, Scaling, 
  Smile, CloudRain, Zap,
  Dumbbell, Moon, Salad,
  MessageCircle, Briefcase,
  AlertTriangle, HeartHandshake,
  Check
} from 'lucide-react';

const MOOD_TAGS = [
  'Joyful', 'Calm', 'Relaxed', 'Content', 'Peaceful', 'Hopeful', 'Energetic',
  'Anxious', 'Overwhelmed', 'Tired', 'Stressed', 'Frustrated', 'Apathetic',
  'Sad', 'Angry', 'Restless', 'Bored', 'Lonely', 'Distracted', 'Grateful',
  'Excited', 'Nervous', 'Numb', 'Inspired', 'Tense'
];

const WORKOUT_TYPES = [
  { id: 'yoga', label: 'Yoga/Stretch', icon: Activity },
  { id: 'cardio', label: 'Cardio', icon: Zap },
  { id: 'weights', label: 'Weights', icon: Dumbbell },
  { id: 'none', label: 'Rest', icon: Moon }
];

const DIET_TYPES = ['Balanced', 'High Protein', 'Keto', 'Vegan', 'Fast Food', 'Skipped Meals'];
const SOCIAL_TYPES = ['In Person', 'Video Call', 'Audio Call', 'Text Only', 'None'];

export default function SecondaryCheckin({ onComplete }) {
  const [step, setStep] = useState(0);
  
  // State for all 10 fields
  const [data, setData] = useState({
    demographics: { age: '', weight: '', height: '' },
    moodKeywords: [],
    workout: { type: '', duration: 0 },
    painLevel: { score: 1, source: '' },
    diet: { type: '', details: '' },
    sleep: 7, // hours default
    social: [], // array of types
    workHours: 8, // default
    triggers: [],
    support: []
  });

  const [triggerInput, setTriggerInput] = useState('');
  const [supportInput, setSupportInput] = useState('');

  const nextStep = () => setStep(s => Math.min(s + 1, 9));
  const prevStep = () => setStep(s => Math.max(s - 1, 0));

  const updateData = (key, value) => {
    setData(prev => ({ ...prev, [key]: value }));
  };

  const handleFinish = () => {
    onComplete(data);
  };

  const renderStep = () => {
    switch(step) {
      case 0:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center text-indigo-400">
              <User className="mr-2" /> Demographics
            </h3>
            <p className="text-slate-400 text-sm">Help us tailor your results (only asked once).</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase">Age</label>
                <input type="number" placeholder="e.g. 28" 
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500"
                  value={data.demographics.age} onChange={e => updateData('demographics', {...data.demographics, age: e.target.value})} 
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase">Weight (kg/lbs)</label>
                <input type="text" placeholder="e.g. 70kg" 
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500"
                  value={data.demographics.weight} onChange={e => updateData('demographics', {...data.demographics, weight: e.target.value})} 
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase">Height</label>
                <input type="text" placeholder="e.g. 5'10 / 178cm" 
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500"
                  value={data.demographics.height} onChange={e => updateData('demographics', {...data.demographics, height: e.target.value})} 
                />
              </div>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center text-pink-400">
              <Smile className="mr-2" /> Mood Keywords
            </h3>
            <p className="text-slate-400 text-sm">Select any tags that describe how you are feeling today.</p>
            <div className="flex flex-wrap gap-2">
              {MOOD_TAGS.map(tag => {
                const isSelected = data.moodKeywords.includes(tag);
                return (
                  <button key={tag} onClick={() => {
                    const newTags = isSelected 
                      ? data.moodKeywords.filter(t => t !== tag)
                      : [...data.moodKeywords, tag];
                    updateData('moodKeywords', newTags);
                  }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border
                    ${isSelected ? 'bg-pink-500 text-white border-pink-500 scale-105 shadow-[0_0_10px_theme(colors.pink.500)]' 
                                 : 'bg-slate-800 text-slate-400 border-slate-700 hover:border-pink-500/50 hover:text-pink-300'}`}
                  >
                    {tag}
                  </button>
                )
              })}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-8">
            <h3 className="text-xl font-bold flex items-center text-orange-400">
              <Zap className="mr-2" /> Physical Movement
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {WORKOUT_TYPES.map(type => {
                const isSelected = data.workout.type === type.id;
                const Icon = type.icon;
                return (
                  <button key={type.id} onClick={() => updateData('workout', {...data.workout, type: type.id})}
                    className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all
                      ${isSelected ? 'bg-orange-500/20 border-orange-500 text-orange-400 scale-105 shadow-lg' 
                                   : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'}`}
                  >
                    <Icon className="w-8 h-8 mb-2" />
                    <span className="text-sm font-semibold">{type.label}</span>
                  </button>
                )
              })}
            </div>
            {data.workout.type !== 'none' && data.workout.type !== '' && (
              <div className="pt-4 border-t border-slate-700 mt-6">
                <label className="block text-sm font-semibold text-slate-300 mb-4 flex items-center justify-between">
                  <span>Duration (Minutes)</span>
                  <span className="text-orange-400 text-lg">{data.workout.duration} min</span>
                </label>
                <input type="range" min="0" max="180" step="5"
                  value={data.workout.duration}
                  onChange={e => updateData('workout', {...data.workout, duration: parseInt(e.target.value)})}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
                />
              </div>
            )}
          </div>
        );
      case 3:
         return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center text-red-400">
              <AlertTriangle className="mr-2" /> Pain or Discomfort
            </h3>
            <p className="text-slate-400 text-sm">Drag to state your pain level (1 = None, 10 = Severe).</p>
            <div className="py-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-slate-400 text-xs font-bold uppercase">Level</span>
                  <span className="text-3xl font-black text-red-500">{data.painLevel.score}</span>
                </div>
                <input type="range" min="1" max="10" step="1"
                  value={data.painLevel.score}
                  onChange={e => updateData('painLevel', {...data.painLevel, score: parseInt(e.target.value)})}
                  className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-red-500"
                />
            </div>
            {data.painLevel.score > 2 && (
               <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                  <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase">Source / Injury (Optional)</label>
                  <input type="text" placeholder="e.g. Lower back pain" 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-red-500"
                    value={data.painLevel.source} onChange={e => updateData('painLevel', {...data.painLevel, source: e.target.value})} 
                  />
               </motion.div>
            )}
          </div>
         );
      case 4:
         return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center text-emerald-400">
              <Salad className="mr-2" /> Diet & Nutrition
            </h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {DIET_TYPES.map(type => {
                const isSelected = data.diet.type === type;
                return (
                  <button key={type} onClick={() => updateData('diet', {...data.diet, type})}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border
                    ${isSelected ? 'bg-emerald-500 text-white border-emerald-500 shadow-md scale-105' 
                                 : 'bg-slate-800 text-slate-400 border-slate-700 hover:border-emerald-500/50'}`}
                  >
                    {type}
                  </button>
                )
              })}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase">Dish / Nutrient details (Optional)</label>
              <textarea placeholder="e.g. Chicken salad, low carbs..." rows={3}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-emerald-500 resize-none outline-none"
                value={data.diet.details} onChange={e => updateData('diet', {...data.diet, details: e.target.value})} 
              />
            </div>
          </div>
         );
      case 5:
         return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center text-indigo-300">
              <Moon className="mr-2" /> Sleep Quality
            </h3>
            <p className="text-slate-400 text-sm">How many hours did you sleep?</p>
            <div className="flex items-center justify-center py-12">
               <div className="relative w-48 h-48 rounded-full border-8 border-slate-800 flex items-center justify-center">
                  <div className="absolute top-0 left-0 w-full h-full rounded-full border-8 border-indigo-500 opacity-20 pointer-events-none" />
                  <div className="text-center z-10">
                    <span className="text-5xl font-black text-indigo-400">{data.sleep}</span>
                    <span className="block text-slate-500 text-sm font-bold uppercase mt-1">Hours</span>
                  </div>
               </div>
            </div>
            <input type="range" min="0" max="16" step="0.5"
                  value={data.sleep}
                  onChange={e => updateData('sleep', parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-400"
            />
          </div>
         );
      case 6:
         return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center text-cyan-400">
              <MessageCircle className="mr-2" /> Social Interactions
            </h3>
            <p className="text-slate-400 text-sm">Select the types of conversations you had today.</p>
            <div className="flex flex-col gap-3">
              {SOCIAL_TYPES.map(type => {
                const isSelected = data.social.includes(type);
                return (
                  <button key={type} onClick={() => {
                    if (type === 'None') updateData('social', ['None']);
                    else {
                      const base = data.social.filter(t => t !== 'None');
                      const newTags = isSelected ? base.filter(t => t !== type) : [...base, type];
                      updateData('social', newTags);
                    }
                  }}
                  className={`w-full text-left px-5 py-4 rounded-xl font-medium transition-all duration-300 flex items-center justify-between
                    ${isSelected ? 'bg-cyan-500/20 border border-cyan-500 text-cyan-300' 
                                 : 'bg-slate-800 border border-slate-700 text-slate-400 hover:bg-slate-750'}`}
                  >
                    <span>{type}</span>
                    {isSelected && <Check className="w-5 h-5 text-cyan-400" />}
                  </button>
                )
              })}
            </div>
          </div>
         );
      case 7:
         return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center text-amber-400">
              <Briefcase className="mr-2" /> Work Context
            </h3>
            <p className="text-slate-400 text-sm">How many hours did you actively work today?</p>
            <div className="py-8">
                <div className="flex justify-between items-center mb-8 bg-slate-900 border border-slate-700 p-6 rounded-2xl">
                  <span className="text-slate-400 font-bold uppercase tracking-widest text-sm">Logged</span>
                  <span className="text-4xl font-black text-amber-400">{data.workHours}h</span>
                </div>
                <input type="range" min="0" max="18" step="0.5"
                  value={data.workHours}
                  onChange={e => updateData('workHours', parseFloat(e.target.value))}
                  className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-400"
                />
            </div>
          </div>
         );
      case 8:
         return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center text-rose-500">
              <CloudRain className="mr-2" /> Key Triggers
            </h3>
            <p className="text-slate-400 text-sm">Identify stressors or triggers (people, occasions, environments) acting up today.</p>
            
            <form onSubmit={e => {
              e.preventDefault();
              if (triggerInput.trim()) {
                 updateData('triggers', [...data.triggers, triggerInput.trim()]);
                 setTriggerInput('');
              }
            }} className="flex gap-2">
              <input type="text" placeholder="e.g. Budget Meeting" 
                className="flex-1 bg-slate-900 border border-slate-700 rounded-lg p-3 text-white outline-none focus:border-rose-500"
                value={triggerInput} onChange={e => setTriggerInput(e.target.value)} 
              />
              <button type="submit" className="bg-rose-500 hover:bg-rose-400 text-white p-3 rounded-lg transition-colors">
                <Plus className="w-6 h-6" />
              </button>
            </form>

            <div className="flex flex-wrap gap-2 mt-4">
              {data.triggers.map((t, i) => (
                <span key={i} className="flex items-center px-3 py-1.5 bg-rose-500/20 text-rose-300 border border-rose-500/50 rounded-lg text-sm font-medium">
                  {t}
                  <button onClick={() => updateData('triggers', data.triggers.filter((_, idx) => idx !== i))} className="ml-2 hover:text-white">
                     <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
         );
      case 9:
         return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center text-emerald-400">
              <HeartHandshake className="mr-2" /> Support Factors
            </h3>
            <p className="text-slate-400 text-sm">List people, practices, or spaces that brought you comfort today.</p>
            
            <form onSubmit={e => {
              e.preventDefault();
              if (supportInput.trim()) {
                 updateData('support', [...data.support, supportInput.trim()]);
                 setSupportInput('');
              }
            }} className="flex gap-2">
              <input type="text" placeholder="e.g. Talking to Mom" 
                className="flex-1 bg-slate-900 border border-slate-700 rounded-lg p-3 text-white outline-none focus:border-emerald-500"
                value={supportInput} onChange={e => setSupportInput(e.target.value)} 
              />
              <button type="submit" className="bg-emerald-500 hover:bg-emerald-400 text-white p-3 rounded-lg transition-colors">
                <Plus className="w-6 h-6" />
              </button>
            </form>

            <div className="flex flex-wrap gap-2 mt-4">
              {data.support.map((t, i) => (
                <span key={i} className="flex items-center px-3 py-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 rounded-lg text-sm font-medium">
                  {t}
                  <button onClick={() => updateData('support', data.support.filter((_, idx) => idx !== i))} className="ml-2 hover:text-white">
                     <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
         );
      default: return null;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-2xl mx-auto"
    >
      {/* Progress Bar Header */}
      <div className="flex items-center justify-between mb-8 px-2">
         <span className="text-slate-400 text-sm font-semibold tracking-wider uppercase">Context Enrichment</span>
         <span className="text-indigo-400 font-bold bg-indigo-500/20 px-3 py-1 rounded-full text-sm">
           Step {step + 1} of 10
         </span>
      </div>

      <div className="flex gap-1 mb-8">
        {Array.from({length: 10}).map((_, i) => (
           <div key={i} className={`flex-1 h-1.5 rounded-full ${i <= step ? 'bg-indigo-500' : 'bg-slate-700'}`} />
        ))}
      </div>

      {/* Main Content Area */}
      <section className="bg-slate-800 p-6 md:p-8 rounded-3xl shadow-xl border border-slate-700 min-h-[350px] relative">
         <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
               {renderStep()}
            </motion.div>
         </AnimatePresence>
      </section>

      {/* Navigation Footer */}
      <div className="flex justify-between items-center mt-8">
         <button 
           onClick={prevStep}
           disabled={step === 0}
           className={`px-6 py-3 rounded-xl font-semibold flex items-center transition-colors
             ${step === 0 ? 'opacity-0 pointer-events-none' : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'}`}
         >
           <ArrowLeft className="w-5 h-5 mr-2" /> Back
         </button>

         {step < 9 ? (
            <button 
              onClick={nextStep}
              className="px-6 py-3 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl font-bold flex items-center shadow-lg shadow-indigo-500/20 transition-all"
            >
              Continue <ArrowRight className="w-5 h-5 ml-2" />
            </button>
         ) : (
            <button 
              onClick={handleFinish}
              className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-400 text-white rounded-xl font-bold flex items-center shadow-lg shadow-emerald-500/30 transition-all hover:scale-105"
            >
              Generate Tailored Plan <Check className="w-5 h-5 ml-2" />
            </button>
         )}
      </div>

    </motion.div>
  );
}
