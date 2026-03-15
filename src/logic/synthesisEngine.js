/**
 * synthesisEngine.js
 * Iteration 9: Personalized Synthesis Engine
 *
 * Architecture:
 * 1. SIGNAL ANALYSIS: Each input dimension (sleep, work, mood, etc.) 
 *    is scored and tagged to identify specific risks/opportunities.
 * 2. INSIGHT GENERATION: Rules fire based on exact signal thresholds,
 *    producing a specific `insight` + `rationale` + `action` set.
 * 3. PLAN STRUCTURING: Insights are ranked by urgency and priority,
 *    then assembled into measurable daily + weekly flow items.
 * 4. NARRATIVE LAYER: A conversational summary is generated per dimension.
 */

// ─────────────────────────────────────────────
// SECTION 1: SIGNAL DEFINITIONS
// Each signal maps a user input to a named tag 
// that rules can reference.
// ─────────────────────────────────────────────
function extractSignals(core, secondary, thoughtDump) {
  const signals = [];

  // --- 4 Core Attributes ---
  if (core.mood < 4) signals.push({ tag: 'LOW_MOOD', severity: 'HIGH', value: core.mood });
  else if (core.mood >= 8) signals.push({ tag: 'HIGH_MOOD', severity: 'LOW', value: core.mood });

  if (core.physical < 4) signals.push({ tag: 'LOW_ENERGY', severity: 'HIGH', value: core.physical });
  else if (core.physical >= 8) signals.push({ tag: 'HIGH_ENERGY', severity: 'LOW', value: core.physical });

  if (core.emotional < 4) signals.push({ tag: 'EMOTIONAL_STRAIN', severity: 'HIGH', value: core.emotional });
  
  if (core.social < 3) signals.push({ tag: 'SOCIAL_ISOLATION', severity: 'MEDIUM', value: core.social });
  else if (core.social >= 8) signals.push({ tag: 'STRONG_SOCIAL', severity: 'LOW', value: core.social });

  // --- Sleep ---
  if (secondary.sleep < 5) signals.push({ tag: 'SLEEP_DEPRIVED', severity: 'CRITICAL', value: secondary.sleep });
  else if (secondary.sleep < 7) signals.push({ tag: 'SLEEP_DEFICIT', severity: 'MEDIUM', value: secondary.sleep });
  else if (secondary.sleep > 10) signals.push({ tag: 'OVERSLEEPING', severity: 'MEDIUM', value: secondary.sleep });
  else signals.push({ tag: 'GOOD_SLEEP', severity: 'NONE', value: secondary.sleep });

  // --- Work Hours ---
  if (secondary.workHours > 12) signals.push({ tag: 'OVERWORKING_CRITICAL', severity: 'CRITICAL', value: secondary.workHours });
  else if (secondary.workHours >= 9) signals.push({ tag: 'OVERWORKING', severity: 'MEDIUM', value: secondary.workHours });
  else if (secondary.workHours < 4) signals.push({ tag: 'LIGHT_WORKDAY', severity: 'LOW', value: secondary.workHours });

  // --- Workout ---
  const workoutType = secondary.workout?.type || 'Rest';
  if (workoutType === 'Rest' || secondary.workout?.duration === 0) {
    signals.push({ tag: 'NO_MOVEMENT', severity: 'MEDIUM', value: workoutType });
  } else {
    signals.push({ tag: `ACTIVE_${workoutType.toUpperCase()}`, severity: 'NONE', value: workoutType });
  }

  // --- Diet ---
  const dietType = secondary.diet?.type || 'Balanced';
  if (dietType === 'Fast Food') signals.push({ tag: 'POOR_DIET', severity: 'MEDIUM', value: dietType });
  else if (dietType === 'Nourishing' || dietType === 'Balanced') signals.push({ tag: 'GOOD_DIET', severity: 'NONE', value: dietType });
  else signals.push({ tag: 'AVERAGE_DIET', severity: 'LOW', value: dietType });

  // --- Social Connection ---
  const socialCount = secondary.social?.length ?? 0;
  if (socialCount === 0) signals.push({ tag: 'ZERO_SOCIAL_TODAY', severity: 'MEDIUM' });
  else if (socialCount >= 3) signals.push({ tag: 'RICH_SOCIAL_DAY', severity: 'NONE' });

  // --- Thought Dump NLP ---
  const lower = (thoughtDump || '').toLowerCase();
  const stressWords = ['overwhelm', 'stress', 'anxious', 'anxiety', 'panic', 'dread', 'worry', 'scared', 'afraid'];
  const sadWords = ['sad', 'depress', 'hopeless', 'empty', 'alone', 'lonely', 'lost', 'numb', 'cry'];
  const positiveWords = ['grateful', 'happy', 'excited', 'calm', 'focused', 'motivated', 'love', 'joy', 'peace'];
  const fatigueWords = ['tired', 'exhaust', 'drain', 'burnout', 'fatigue', 'no energy'];

  const stressCount = stressWords.filter(w => lower.includes(w)).length;
  const sadCount = sadWords.filter(w => lower.includes(w)).length;
  const posCount = positiveWords.filter(w => lower.includes(w)).length;
  const fatigueCount = fatigueWords.filter(w => lower.includes(w)).length;

  if (stressCount >= 2) signals.push({ tag: 'THOUGHT_STRESSED', severity: 'HIGH', value: stressCount });
  if (sadCount >= 2) signals.push({ tag: 'THOUGHT_SAD', severity: 'HIGH', value: sadCount });
  if (fatigueCount >= 1) signals.push({ tag: 'THOUGHT_FATIGUED', severity: 'MEDIUM', value: fatigueCount });
  if (posCount >= 2) signals.push({ tag: 'THOUGHT_POSITIVE', severity: 'NONE', value: posCount });

  return { signals, posCount, stressCount, sadCount, fatigueCount, socialCount };
}

// ─────────────────────────────────────────────
// SECTION 2: RULE ENGINE
// Each rule checks for specific signal tags and
// emits a structured `Insight` object.
// ─────────────────────────────────────────────

const INSIGHT_RULES = [
  {
    id: 'sleep_deprived',
    check: (signals) => signals.some(s => s.tag === 'SLEEP_DEPRIVED'),
    generate: (signals) => {
      const hrs = signals.find(s => s.tag === 'SLEEP_DEPRIVED').value;
      return {
        priority: 1,
        category: 'Recovery',
        title: 'Critical Sleep Deficit',
        insight: `You logged only ${hrs} hours of sleep — well below the 7h minimum your body needs for cognitive function and emotional regulation.`,
        rationale: 'Sleep architecture consolidates memories, regulates cortisol, and restores your nervous system. Under 5 hours sharply elevates stress reactivity and emotional overwhelm.',
        actions: [
          { label: 'Tonight', action: `Sleep at least ${Math.ceil(8 - hrs + hrs)} hours. Set an alarm to go to bed by 10 PM.`, metric: '8h target', trackable: 'Track this in your morning check-in' },
          { label: 'Routine', action: 'Start a 15-min wind-down: dim lights, no screens, gentle stretching or reading.', metric: '15 min daily', trackable: 'Log per night this week' },
        ]
      };
    }
  },
  {
    id: 'sleep_deficit',
    check: (signals) => signals.some(s => s.tag === 'SLEEP_DEFICIT'),
    generate: (signals) => {
      const hrs = signals.find(s => s.tag === 'SLEEP_DEFICIT').value;
      return {
        priority: 2,
        category: 'Recovery',
        title: 'Sleep Below Optimal',
        insight: `${hrs} hours of sleep is below the 7–9 hour healthy range, which can subtly impair focus and emotional resilience over time.`,
        rationale: 'Chronic sub-7h sleep compounds daily — even a 60-minute deficit reduces working memory and emotional patience by up to 20%.',
        actions: [
          { label: 'Nudge', action: `Move your bedtime 30 minutes earlier this week to target 7.5 hours.`, metric: '7.5h target', trackable: 'Check-in each morning' },
        ]
      };
    }
  },
  {
    id: 'overwork_critical',
    check: (signals) => signals.some(s => s.tag === 'OVERWORKING_CRITICAL'),
    generate: (signals) => {
      const hrs = signals.find(s => s.tag === 'OVERWORKING_CRITICAL').value;
      return {
        priority: 1,
        category: 'Boundaries',
        title: 'Unsustainable Work Load',
        insight: `Working ${hrs} hours today places you in burnout territory. The human nervous system is not designed for sustained high-load operation at this intensity.`,
        rationale: 'Research shows productivity drops by 25% after 10-hour workdays. Decision quality, emotional regulation, and creativity all decline sharply past this threshold.',
        actions: [
          { label: 'Today', action: 'Identify your 3 most critical tasks. Protect them. Let everything else wait.', metric: '3-task rule', trackable: 'Tick when done' },
          { label: 'This Week', action: 'Block a hard stop time (e.g., 7 PM) in your calendar every day this week.', metric: '7 PM cutoff × 5 days', trackable: 'Note compliance in evening' },
          { label: 'Recovery', action: 'Take a 20-minute walk outdoors with no devices after work.', metric: '20 min', trackable: 'Log daily' },
        ]
      };
    }
  },
  {
    id: 'overwork_medium',
    check: (signals) => signals.some(s => s.tag === 'OVERWORKING'),
    generate: (signals) => {
      const hrs = signals.find(s => s.tag === 'OVERWORKING').value;
      return {
        priority: 3,
        category: 'Boundaries',
        title: 'Extended Work Day',
        insight: `At ${hrs} hours today, you're stretching your cognitive bandwidth. This is sustainable occasionally, but watch for accumulation.`,
        rationale: 'Sustained 9–10h workdays can erode sleep quality and personal recovery time, two critical inputs to your Aatral Score.',
        actions: [
          { label: 'Micro-break', action: 'Every 90 minutes: stand up, stretch for 2 minutes.', metric: '3× breaks today', trackable: 'Set phone alarm' },
        ]
      };
    }
  },
  {
    id: 'no_movement',
    check: (signals) => signals.some(s => s.tag === 'NO_MOVEMENT'),
    generate: () => ({
      priority: 2,
      category: 'Movement',
      title: 'Rest Day — Activate Gently',
      insight: 'No movement logged today. Even on rest days, light movement powerfully supports lymphatic flow, dopamine release, and mood stabilization.',
      rationale: 'Physical activity is the most evidence-backed mood enhancer. Even 10 minutes of brisk walking produces 45 minutes of measurable positive mood uplift.',
      actions: [
        { label: 'Now', action: 'Take a 10-minute brisk walk outside — no headphones, notice what is around you.', metric: '10 min', trackable: 'Check off today' },
        { label: 'This Week', action: 'Schedule 3 movement sessions of any type, even 15-min home yoga counts.', metric: '3× per week', trackable: 'Calendar block' },
      ]
    })
  },
  {
    id: 'poor_diet',
    check: (signals) => signals.some(s => s.tag === 'POOR_DIET'),
    generate: () => ({
      priority: 3,
      category: 'Nourishment',
      title: 'Nutrient Deficit Alert',
      insight: 'Your diet today relied on fast or processed food, which spikes blood sugar and then crashes it — directly impacting your mood and energy.',
      rationale: 'Gut microbiome produces 90% of serotonin. Ultra-processed foods disrupt this, contributing to mood swings and reduced focus within 2–3 hours of consumption.',
      actions: [
        { label: 'Next Meal', action: 'Add one whole food: a piece of fruit, a handful of nuts, or leafy greens.', metric: '1 whole food per meal', trackable: 'Track for 3 days' },
        { label: 'Hydration', action: 'Drink 500ml of water in the next 30 minutes.', metric: '500ml now', trackable: 'Immediate' },
      ]
    })
  },
  {
    id: 'social_isolation',
    check: (signals) => signals.some(s => s.tag === 'SOCIAL_ISOLATION') || signals.some(s => s.tag === 'ZERO_SOCIAL_TODAY'),
    generate: () => ({
      priority: 2,
      category: 'Connection',
      title: 'Human Connection Gap',
      insight: 'Low social scores combined with no meaningful connection logged today indicates potential isolation, one of the strongest predictors of emotional decline.',
      rationale: 'Social connection is a primary human need. Even brief, warm interactions trigger oxytocin release, which directly lowers cortisol and stress reactivity.',
      actions: [
        { label: 'Today', action: 'Send one genuine, personal message to someone you care about (not a reply — an initiation).', metric: '1 connection', trackable: 'Done / Not done' },
        { label: 'This Week', action: 'Schedule one face-to-face or video call with a trusted person.', metric: '1 meaningful call', trackable: 'Calendar it now' },
      ]
    })
  },
  {
    id: 'thought_stressed',
    check: (signals) => signals.some(s => s.tag === 'THOUGHT_STRESSED'),
    generate: (signals) => {
      const count = signals.find(s => s.tag === 'THOUGHT_STRESSED').value;
      return {
        priority: 1,
        category: 'Mind',
        title: 'Elevated Stress Pattern',
        insight: `Your thought dump shows ${count} stress-related themes. This signals active mental load that your body is processing as a threat.`,
        rationale: 'Prolonged stress activates the HPA axis, flooding your body with cortisol. Left unaddressed, this suppresses immunity, worsens sleep, and accelerates emotional fatigue.',
        actions: [
          { label: 'Right Now', action: 'Do 4-7-8 breathing: Inhale 4s → Hold 7s → Exhale 8s. Repeat 4 cycles.', metric: '4 cycles', trackable: 'Immediate relief' },
          { label: 'Today', action: 'Write down the ONE specific stressor causing the most tension. Then write one possible action step.', metric: '1 written stressor + 1 action', trackable: 'Journaling' },
        ]
      };
    }
  },
  {
    id: 'thought_sad',
    check: (signals) => signals.some(s => s.tag === 'THOUGHT_SAD'),
    generate: () => ({
      priority: 1,
      category: 'Emotional Health',
      title: 'Emotional Weight Detected',
      insight: 'Your words today carry sadness or emotional heaviness. This is valid — and worth honoring, not pushing through.',
      rationale: 'Suppressing emotional pain increases its intensity over time. Naming it and taking micro-steps towards care is the most effective evidence-based path forward.',
      actions: [
        { label: 'Today', action: 'Allow yourself 10 minutes of deliberate stillness — sit quietly, no agenda.', metric: '10 min stillness', trackable: 'Check off' },
        { label: 'Reach Out', action: 'Tell one trusted person how you are actually feeling today.', metric: '1 honest conversation', trackable: 'Done/Not done' },
        { label: 'Support', action: 'If this weight persists beyond 3 days, speak to a counsellor or therapist.', metric: 'Ongoing check-in', trackable: 'Daily self-assessment' },
      ]
    })
  },
  {
    id: 'thought_fatigued',
    check: (signals) => signals.some(s => s.tag === 'THOUGHT_FATIGUED'),
    generate: () => ({
      priority: 2,
      category: 'Vitality',
      title: 'Fatigue in Focus',
      insight: 'Your thoughts indicate significant fatigue. This is your body communicating a real recovery need, not a weakness.',
      rationale: 'Fatigue is a compound signal — sleep, nutrition, movement, and emotional load all contribute. Addressing even one factor has cascading benefits.',
      actions: [
        { label: 'Now', action: 'Take a 20-minute nap if possible, or rest your eyes for 10 minutes without screens.', metric: '20 min rest', trackable: 'Log outcome' },
      ]
    })
  },
  {
    id: 'emotional_strain',
    check: (signals) => signals.some(s => s.tag === 'EMOTIONAL_STRAIN'),
    generate: (signals) => {
      const val = signals.find(s => s.tag === 'EMOTIONAL_STRAIN').value;
      return {
        priority: 2,
        category: 'Emotional Health',
        title: 'Emotional Balance is Low',
        insight: `Your emotional balance score of ${val}/10 indicates internal friction — you may be managing more than what's visible on the surface.`,
        rationale: 'Emotional regulation is a learnable skill. Regular micro-moments of self-compassion and nervous system reset are more effective than periodic big interventions.',
        actions: [
          { label: 'Morning', action: 'Write 3 sentences: What you are feeling. Why it makes sense. One kind thing you can do for yourself.', metric: '3 sentences daily', trackable: 'Morning journal' },
          { label: 'Weekly', action: 'Schedule one hour of unstructured time — just for you, no productivity agenda.', metric: '1h/week', trackable: 'Calendar block' },
        ]
      };
    }
  },
  {
    id: 'thriving_accelerant',
    check: (signals, core) => core.mood >= 8 && core.physical >= 8,
    generate: (signals, core, secondary) => ({
      priority: 4,
      category: 'Growth',
      title: 'Peak State — Channel It',
      insight: `With mood at ${core.mood}/10 and physical energy at ${core.physical}/10, you are in a peak performance window. This energy is an asset — invest it wisely.`,
      rationale: 'High-state days are optimal for creative work, deep focus, and stretching your comfort zone. The neurochemistry most supports learning and bold action today.',
      actions: [
        { label: 'Today', action: 'Tackle the one task you have been postponing that requires courage or creativity.', metric: '1 courageous task', trackable: 'Done/Not done' },
        { label: 'Amplify', action: 'Do a strength-based workout that matches your energy level.', metric: `${secondary.workout?.type || 'Movement'} session`, trackable: 'Log duration' },
      ]
    })
  },
];

// ─────────────────────────────────────────────
// SECTION 3: SCORE CALCULATION
// ─────────────────────────────────────────────
export function calculateAatralScore(attributes) {
  const { mood, physical, emotional, social } = attributes;
  const score = (mood * 3) + (emotional * 3) + (physical * 2) + (social * 2);
  return Math.round(score);
}

// ─────────────────────────────────────────────
// SECTION 4: MAIN SYNTHESIS FUNCTION
// Returns a rich, structured synthesis object
// that UnifiedResults renders.
// ─────────────────────────────────────────────
export function generatePersonalSynthesis(core, thoughtDump, secondary) {
  const score = calculateAatralScore(core);
  const { signals, posCount, stressCount, sadCount, fatigueCount } = extractSignals(core, secondary, thoughtDump);

  // Determine state
  let state = 'Neutral';
  if (score >= 80) state = 'Thriving';
  else if (score >= 60) state = 'Balanced';
  else if (score >= 40) state = 'Navigating';
  else state = 'In Recovery';

  // Fire rules
  const firedInsights = INSIGHT_RULES
    .filter(rule => rule.check(signals, core, secondary))
    .map(rule => rule.generate(signals, core, secondary))
    .filter(Boolean)
    .sort((a, b) => a.priority - b.priority);

  // Build narrative
  const narrative = buildNarrative(score, state, core, secondary, posCount, stressCount, sadCount, fatigueCount);

  // Structure daily plan
  const daily = buildDailyPlan(firedInsights, core, secondary);

  // Structure weekly plan
  const weekly = buildWeeklyPlan(firedInsights, state, core, secondary);

  return {
    score,
    state,
    narrative,
    insights: firedInsights,
    daily,
    weekly,
  };
}

// ─────────────────────────────────────────────
// SECTION 5: NARRATIVE BUILDER
// Produces a rich, personalized 2-3 sentence
// text summary of the user's current state.
// ─────────────────────────────────────────────
function buildNarrative(score, state, core, secondary, posCount, stressCount, sadCount, fatigueCount) {
  const lines = [];

  // Opening
  if (state === 'Thriving') {
    lines.push(`You are in a strong, elevated state today — your energy and emotional tone reflect real vitality.`);
  } else if (state === 'Balanced') {
    lines.push(`You are holding steady today — a foundation worth protecting and building upon.`);
  } else if (state === 'Navigating') {
    lines.push(`Today carries some weight. That is real, and this report is here to help you navigate it with intention.`);
  } else {
    lines.push(`Some days are harder than others. Today seems to be one of those — and that takes courage to show up for.`);
  }

  // Key signal callout
  if (secondary.sleep < 5) {
    lines.push(`Your sleep was critically short at ${secondary.sleep} hours — this is the highest-leverage change you can make today.`);
  } else if (stressCount >= 2) {
    lines.push(`Your words carry active stress. The suggestions below are designed specifically to interrupt that pattern and restore calm.`);
  } else if (sadCount >= 2) {
    lines.push(`Emotional heaviness is present in your thoughts today — your personalized plan prioritizes gentle, restorative care.`);
  } else if (fatigueCount >= 1) {
    lines.push(`Fatigue is showing up — your plan today focuses on strategic recovery rather than pushing through.`);
  } else if (secondary.workHours > 12) {
    lines.push(`You're running a ${secondary.workHours}-hour workday, which your system is feeling. Today's plan is designed to counterbalance that load.`);
  } else if (posCount >= 2) {
    lines.push(`Your thought energy today is bright and constructive — your plan is designed to channel and amplify that forward.`);
  }

  // Closing prompt
  lines.push(`Here is what your body and mind need most right now, grounded in what you shared.`);

  return lines.join(' ');
}

// ─────────────────────────────────────────────
// SECTION 6: PLAN BUILDERS
// ─────────────────────────────────────────────
function buildDailyPlan(insights, core, secondary) {
  // Morning: highest priority action
  const morningInsight = insights[0];
  const afternoonInsight = insights[1] || insights[0];
  const eveningInsight = insights[2] || insights[1] || insights[0];

  return {
    morning: morningInsight
      ? { slot: 'Morning', title: morningInsight.title, action: morningInsight.actions[0]?.action, metric: morningInsight.actions[0]?.metric, rationale: morningInsight.rationale }
      : { slot: 'Morning', title: 'Mindful Start', action: 'Drink a glass of water, take 5 deep breaths, and set one intention for the day.', metric: '5 breaths + 1 intention', rationale: 'Morning rituals anchor your nervous system and prime intentional action.' },
    afternoon: afternoonInsight
      ? { slot: 'Afternoon', title: afternoonInsight.title, action: afternoonInsight.actions[1]?.action || afternoonInsight.actions[0]?.action, metric: afternoonInsight.actions[1]?.metric || afternoonInsight.actions[0]?.metric, rationale: afternoonInsight.rationale }
      : { slot: 'Afternoon', title: 'Energy Reset', action: 'Step away from your desk for 10 minutes. Walk, stretch, or sit outside.', metric: '10 min break', rationale: 'Cognitive performance peaks with deliberate recovery intervals.' },
    evening: eveningInsight
      ? { slot: 'Evening', title: eveningInsight.title, action: eveningInsight.actions[eveningInsight.actions.length - 1]?.action, metric: eveningInsight.actions[eveningInsight.actions.length - 1]?.metric, rationale: eveningInsight.rationale }
      : { slot: 'Evening', title: 'Conscious Close', action: 'Write down 1 thing that went well and 1 thing you are grateful for.', metric: '2-item gratitude', rationale: 'Gratitude practice rewires neural pathways over time towards baseline positivity.' },
  };
}

function buildWeeklyPlan(insights, state, core, secondary) {
  // Focus derived from highest-priority insight category
  const topCategory = insights[0]?.category || 'Wellness';
  
  let focus;
  if (topCategory === 'Recovery') focus = `This week, your primary mandate is sleep recovery. Target 7.5+ hours every night. Everything else is secondary to this.`;
  else if (topCategory === 'Boundaries') focus = `This week, establish one firm daily work boundary — a hard stop time — and protect it without negotiation.`;
  else if (topCategory === 'Movement') focus = `This week, attach movement to an existing habit: a walk after lunch, stretching before bed. Small anchors beat big plans.`;
  else if (topCategory === 'Mind') focus = `This week, practice one daily stress-release technique (breathing, journaling, or walking) with full presence.`;
  else if (topCategory === 'Emotional Health') focus = `This week, prioritize one honest, genuine conversation per day — even a brief check-in with yourself counts.`;
  else if (topCategory === 'Connection') focus = `This week, initiate connection rather than waiting for it — one message, one call, one plan.`;
  else if (topCategory === 'Growth') focus = `This week, pursue the one project or conversation you've been delaying. Your energy is optimal — use it.`;
  else focus = `This week, focus on consistency in your 3 core pillars: sleep, movement, and at least one moment of stillness daily.`;

  // Build 5 measurable weekly activities (non-generic)
  const activities = [];
  
  // From top insights
  insights.slice(0, 3).forEach(insight => {
    insight.actions.forEach(action => {
      if (activities.length < 5) {
        activities.push({
          category: insight.category,
          activity: action.action,
          metric: action.metric,
          trackable: action.trackable,
        });
      }
    });
  });

  // Pad to 5 if needed
  const defaults = [
    { category: 'Awareness', activity: 'Complete your Aatral check-in 3 days in a row.', metric: '3-day streak', trackable: 'Each morning check-in' },
    { category: 'Mind', activity: 'Meditate or sit in silence for 5 minutes before looking at your phone each morning.', metric: '5 min × 5 days', trackable: 'Morning log' },
    { category: 'Body', activity: 'Consume at least 2.5 litres of water every day this week.', metric: '2.5L/day', trackable: 'Water tracker' },
  ];
  let di = 0;
  while (activities.length < 5 && di < defaults.length) {
    activities.push(defaults[di++]);
  }

  return { focus, activities: activities.slice(0, 5) };
}

// ─────────────────────────────────────────────
// LEGACY SHIM — preserves backwards compatibility 
// with App.jsx's current function call signatures
// ─────────────────────────────────────────────
export function analyzeStateAndPropensity(score, thoughtDump, secondary) {
  return { state: 'see synthesis', propensity: 'see synthesis', thoughtAnalysis: thoughtDump };
}
export function getSmartSuggestions() { return []; }
export function generatePlans() { return { daily: {}, weekly: {} }; }
