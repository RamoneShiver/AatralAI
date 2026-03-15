import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Trophy, Flame, Star, TrendingUp } from 'lucide-react';

// ── Mock historical data (to be replaced by real persistence in a later iteration) ──
function generateMockHistory(todayScore) {
  const today = new Date();
  const history = {};

  // Generate 20 past days of plausible scores
  const baseScores = [62, 58, 71, 65, 69, 73, 55, 60, 68, 75, 70, 63, 67, 72, 78, 66, 74, 69, 71, 76];
  for (let i = 20; i >= 1; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    history[key] = baseScores[20 - i];
  }
  // Today
  const todayKey = today.toISOString().slice(0, 10);
  history[todayKey] = todayScore;
  return history;
}

function getScoreColor(score) {
  if (!score) return 'bg-slate-100';
  if (score >= 80) return 'bg-emerald-400';
  if (score >= 65) return 'bg-teal-300';
  if (score >= 50) return 'bg-amber-300';
  return 'bg-rose-300';
}

function getScoreLabel(score) {
  if (score >= 80) return 'Thriving';
  if (score >= 65) return 'Balanced';
  if (score >= 50) return 'Navigating';
  return 'In Recovery';
}

const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function CalendarProgress({ todayScore, insights = [] }) {
  const [expandedTask, setExpandedTask] = useState(null);
  const history = generateMockHistory(todayScore);
  const today = new Date();

  // Build 3-week calendar grid (21 days: -14 to +6)
  const calendarDays = [];
  for (let i = -13; i <= 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const key = d.toISOString().slice(0, 10);
    calendarDays.push({
      date: d,
      key,
      score: history[key] || null,
      isToday: i === 0,
      isFuture: i > 0,
      dayLabel: DAY_LABELS[d.getDay()],
      dayNum: d.getDate(),
    });
  }

  // Today's tasks derived from insights
  const todayTasks = insights.slice(0, 4).flatMap(insight =>
    insight.actions.slice(0, 1).map(action => ({
      id: `${insight.category}-${action.label}`,
      category: insight.category,
      label: action.label,
      text: action.action,
      metric: action.metric,
      done: false,
    }))
  );

  // Leaderboard metrics
  const scores = Object.values(history).filter(Boolean);
  const streak = (() => {
    let s = 0;
    const d = new Date(today);
    while (true) {
      const k = d.toISOString().slice(0, 10);
      if (history[k]) { s++; d.setDate(d.getDate() - 1); }
      else break;
    }
    return s;
  })();
  const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
  const best = scores.length ? Math.max(...scores) : 0;
  const trend = scores.length >= 2 ? scores[scores.length - 1] - scores[scores.length - 2] : 0;

  const CATEGORY_DOT = {
    'Recovery': 'bg-indigo-400', 'Boundaries': 'bg-amber-400', 'Movement': 'bg-emerald-400',
    'Nourishment': 'bg-lime-500', 'Connection': 'bg-pink-400', 'Mind': 'bg-violet-400',
    'Emotional Health': 'bg-rose-400', 'Vitality': 'bg-orange-400', 'Growth': 'bg-teal-400',
  };

  return (
    <div className="w-full space-y-4">

      {/* ── CALENDAR HEATMAP ── */}
      <div className="bg-white/90 backdrop-blur-2xl border border-white/60 shadow-[0_4px_20px_rgb(0,0,0,0.04)] rounded-[2rem] p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-slate-800 text-base flex items-center">
            <TrendingUp className="w-4 h-4 mr-2 text-indigo-400" /> Aatral History
          </h3>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">3-Week View</span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-7 gap-1.5">
          {DAY_LABELS.map(d => (
            <div key={d} className="text-center text-[10px] font-bold text-slate-300 pb-1">{d}</div>
          ))}
          {calendarDays.map((day) => (
            <motion.div
              key={day.key}
              whileHover={{ scale: 1.15 }}
              title={day.score ? `${day.key}: ${day.score} — ${getScoreLabel(day.score)}` : day.isFuture ? 'Future' : 'No data'}
              className={`
                relative h-9 rounded-xl flex flex-col items-center justify-center cursor-default
                ${day.isToday ? 'ring-2 ring-indigo-400 ring-offset-1' : ''}
                ${day.isFuture ? 'bg-slate-50 border border-dashed border-slate-200' : getScoreColor(day.score)}
              `}
            >
              <span className={`text-[10px] font-bold ${day.isFuture || !day.score ? 'text-slate-300' : 'text-white/90'}`}>
                {day.dayNum}
              </span>
              {day.isToday && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-indigo-500 rounded-full border border-white" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-end gap-3 mt-3">
          {[['bg-rose-300','Recovery'],['bg-amber-300','Navigating'],['bg-teal-300','Balanced'],['bg-emerald-400','Thriving']].map(([c, l]) => (
            <div key={l} className="flex items-center gap-1">
              <div className={`w-2.5 h-2.5 rounded ${c}`} />
              <span className="text-[9px] text-slate-400 font-medium">{l}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── STAT STRIP (Leaderboard style) ── */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { icon: Flame, label: 'Streak', value: `${streak}d`, color: 'text-orange-500', bg: 'bg-orange-50' },
          { icon: Star, label: 'Avg Score', value: avg, color: 'text-amber-600', bg: 'bg-amber-50' },
          { icon: Trophy, label: 'Best', value: best, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { icon: TrendingUp, label: 'Trend', value: trend >= 0 ? `+${trend}` : trend, color: trend >= 0 ? 'text-teal-600' : 'text-rose-500', bg: trend >= 0 ? 'bg-teal-50' : 'bg-rose-50' },
        ].map(({ icon: Icon, label, value, color, bg }) => (
          <div key={label} className={`${bg} border border-white rounded-2xl p-4 flex flex-col items-center`}>
            <Icon className={`w-5 h-5 ${color} mb-1`} />
            <span className={`text-xl font-bold ${color}`}>{value}</span>
            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">{label}</span>
          </div>
        ))}
      </div>

      {/* ── TODAY'S TASKS ── */}
      {todayTasks.length > 0 && (
        <div className="bg-white/90 backdrop-blur-2xl border border-white/60 shadow-[0_4px_20px_rgb(0,0,0,0.04)] rounded-[2rem] p-6">
          <h3 className="font-bold text-slate-800 text-base mb-4 flex items-center">
            <CheckCircle2 className="w-4 h-4 mr-2 text-emerald-400" /> Today's Focus Tasks
          </h3>
          <ul className="space-y-2">
            {todayTasks.map((task, i) => (
              <motion.li
                key={task.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => setExpandedTask(expandedTask === i ? null : i)}
                className="flex items-start p-3 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors group"
              >
                <div className={`w-2 h-2 rounded-full ${CATEGORY_DOT[task.category] || 'bg-slate-300'} mt-2 mr-3 flex-shrink-0`} />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between">
                    <span className="text-sm font-semibold text-slate-700 leading-snug">{task.text}</span>
                    <Circle className="w-4 h-4 text-slate-200 ml-3 flex-shrink-0 group-hover:text-emerald-400 transition-colors" />
                  </div>
                  {task.metric && (
                    <span className="text-[10px] text-slate-400 mt-0.5 block">🎯 {task.metric}</span>
                  )}
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
