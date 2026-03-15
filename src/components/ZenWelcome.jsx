import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ─────────────────────────────────────────────────────────────────
// BACKGROUND IMAGES
// ─────────────────────────────────────────────────────────────────
const BG_IMAGES = [
  '/assets/images/soothing_sunlight_1_1773562711345.png',
  '/assets/images/soothing_sunlight_2_1773562744339.png',
  '/assets/images/soothing_sunlight_3_1773562772342.png',
];

// ─────────────────────────────────────────────────────────────────
// CAPTION WORDS — revealed word-by-word for a typewriter feel
// ─────────────────────────────────────────────────────────────────
const CAPTION = "Getting better. One step. One breath. One moment at a time. Everyday.";
const CAPTION_WORDS = CAPTION.split(' ');

// ─────────────────────────────────────────────────────────────────
// AMBIENT MUSIC ENGINE
// Uses Web Audio API to generate a lush, evolving AM-synth pad
// reminiscent of calm morning light — no external files needed.
// ─────────────────────────────────────────────────────────────────
function buildAmbientMusic(ctx) {
  if (!ctx) return () => {};

  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0, ctx.currentTime);
  masterGain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 4); // Gentle fade-in
  masterGain.connect(ctx.destination);

  // Reverb via ConvolverNode (impulse response simulation)
  const convolver = ctx.createConvolver();
  const bufferLen = ctx.sampleRate * 3;
  const reverbBuffer = ctx.createBuffer(2, bufferLen, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const data = reverbBuffer.getChannelData(c);
    for (let i = 0; i < bufferLen; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferLen, 2);
    }
  }
  convolver.buffer = reverbBuffer;

  const reverbGain = ctx.createGain();
  reverbGain.gain.value = 0.4;
  convolver.connect(reverbGain);
  reverbGain.connect(masterGain);

  // ─── CHORD PROGRESSION (C major pentatonic: C – E – G – A – C) ───
  // Each note is a gentle sine wave oscillator with slow vibrato
  const chordFreqs = [
    261.63, // C4
    329.63, // E4
    392.00, // G4
    440.00, // A4
    523.25, // C5
  ];

  const oscillators = [];

  chordFreqs.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    const lfo = ctx.createOscillator(); // Slow vibrato LFO
    const lfoGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.value = freq;

    // LFO for warm vibrato
    lfo.type = 'sine';
    lfo.frequency.value = 0.2 + idx * 0.05; // Slightly different per note
    lfoGain.gain.value = freq * 0.007;
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    // Stagger each note's entry for a blossoming chord
    const delay = idx * 0.8;
    oscGain.gain.setValueAtTime(0, ctx.currentTime + delay);
    oscGain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + delay + 3);

    osc.connect(oscGain);
    oscGain.connect(masterGain);
    oscGain.connect(convolver);

    osc.start(ctx.currentTime + delay);
    lfo.start(ctx.currentTime + delay);

    oscillators.push({ osc, oscGain, lfo });
  });

  // ─── BREATHING PULSE — subtle beat at ~60bpm (calming heart rate) ───
  const pulseInterval = setInterval(() => {
    if (ctx.state === 'closed') { clearInterval(pulseInterval); return; }
    const pOsc = ctx.createOscillator();
    const pGain = ctx.createGain();
    pOsc.type = 'sine';
    pOsc.frequency.value = 174; // Solfeggio pain-relief frequency
    pGain.gain.setValueAtTime(0, ctx.currentTime);
    pGain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 0.5);
    pGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.5);
    pOsc.connect(pGain);
    pGain.connect(masterGain);
    pOsc.start(ctx.currentTime);
    pOsc.stop(ctx.currentTime + 2.5);
  }, 4000); // Every 4 seconds

  // ─── HIGH BELL CHIME — sporadic, delicate ───
  let chimeCount = 0;
  const chimeInterval = setInterval(() => {
    if (ctx.state === 'closed') { clearInterval(chimeInterval); return; }
    chimeCount++;
    const freq = [528, 639, 741][chimeCount % 3]; // Solfeggio frequencies
    const cOsc = ctx.createOscillator();
    const cGain = ctx.createGain();
    cOsc.type = 'sine';
    cOsc.frequency.value = freq;
    cGain.gain.setValueAtTime(0, ctx.currentTime);
    cGain.gain.linearRampToValueAtTime(0.07, ctx.currentTime + 0.2);
    cGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 4);
    cOsc.connect(cGain);
    cGain.connect(convolver);
    cGain.connect(masterGain);
    cOsc.start(ctx.currentTime);
    cOsc.stop(ctx.currentTime + 4);
  }, 8000); // Every 8 seconds

  // Return cleanup function
  return () => {
    clearInterval(pulseInterval);
    clearInterval(chimeInterval);
    // Fade out
    try {
      masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 2);
      setTimeout(() => oscillators.forEach(({ osc, lfo }) => { try { osc.stop(); lfo.stop(); } catch {} }), 2200);
    } catch {}
  };
}

// ─────────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────────
export default function ZenWelcome({ onComplete }) {
  const [bgIndex, setBgIndex] = useState(0);
  const [showTitle, setShowTitle] = useState(false);
  const [showCaption, setShowCaption] = useState(false);
  const [captionWord, setCaptionWord] = useState(0);
  const [showBreathing, setShowBreathing] = useState(false);
  const [showCTA, setShowCTA] = useState(false);
  const [phase, setPhase] = useState('inhale'); // inhale | exhale

  const audioCtxRef = useRef(null);
  const cleanupRef = useRef(null);

  // ── 1. Start music immediately on mount (requires a DOM click to init AudioContext) ──
  // We attach a one-time click listener to the document.
  useEffect(() => {
    const startAudio = () => {
      if (audioCtxRef.current) return;
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtxRef.current = new Ctx();
      cleanupRef.current = buildAmbientMusic(audioCtxRef.current);
      document.removeEventListener('click', startAudio);
      document.removeEventListener('touchstart', startAudio);
    };
    document.addEventListener('click', startAudio, { once: true });
    document.addEventListener('touchstart', startAudio, { once: true });

    return () => {
      document.removeEventListener('click', startAudio);
      document.removeEventListener('touchstart', startAudio);
      if (cleanupRef.current) cleanupRef.current();
    };
  }, []);

  // ── 2. Image carousel — Ken Burns effect via CSS ──
  useEffect(() => {
    const id = setInterval(() => {
      setBgIndex(prev => (prev + 1) % BG_IMAGES.length);
    }, 7000); // 7s per slide
    return () => clearInterval(id);
  }, []);

  // ── 3. Staged reveal timeline ──
  useEffect(() => {
    // Title appears at 0.8s
    const t1 = setTimeout(() => setShowTitle(true), 800);
    // Caption starts at 2.5s
    const t2 = setTimeout(() => setShowCaption(true), 2500);
    // Breathing circle at 4s
    const t3 = setTimeout(() => setShowBreathing(true), 4000);
    // CTA appears after caption has finished word-by-word (approx 5.5s from now)
    const t4 = setTimeout(() => setShowCTA(true), 8500);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, []);

  // ── 4. Caption word reveal tick ──
  useEffect(() => {
    if (!showCaption) return;
    if (captionWord >= CAPTION_WORDS.length) return;
    const id = setTimeout(() => setCaptionWord(w => w + 1), 210);
    return () => clearTimeout(id);
  }, [showCaption, captionWord]);

  // ── 5. Breathing phase toggle ──
  useEffect(() => {
    if (!showBreathing) return;
    const id = setInterval(() => {
      setPhase(p => p === 'inhale' ? 'exhale' : 'inhale');
    }, 4000);
    return () => clearInterval(id);
  }, [showBreathing]);

  const handleBegin = () => {
    if (cleanupRef.current) cleanupRef.current();
    onComplete();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black overflow-hidden flex flex-col items-center justify-center">

      {/* ── BACKGROUND MONTAGE (Ken Burns pan + fade) ── */}
      <AnimatePresence>
        <motion.div
          key={bgIndex}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1.0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 3.5, ease: 'easeInOut' }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${BG_IMAGES[bgIndex]})` }}
        />
      </AnimatePresence>

      {/* ── LIGHT VIGNETTE + WARM TINT OVERLAY ── */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/70 pointer-events-none" />
      <div className="absolute inset-0 bg-amber-50/10 mix-blend-soft-light pointer-events-none" />

      {/* ── SLIDE INDICATORS ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {BG_IMAGES.map((_, i) => (
          <motion.div
            key={i}
            animate={{ width: i === bgIndex ? 24 : 6, opacity: i === bgIndex ? 1 : 0.4 }}
            transition={{ duration: 0.4 }}
            className="h-1.5 rounded-full bg-white"
          />
        ))}
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="relative z-20 flex flex-col items-center text-center px-6 max-w-2xl">

        {/* LOGO + TITLE */}
        <AnimatePresence>
          {showTitle && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="mb-8"
            >
              {/* Logo mark */}
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-lg">
                  <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
                    <circle cx="20" cy="20" r="18" stroke="white" strokeWidth="1.5" strokeOpacity="0.6" />
                    <path d="M12 22 Q20 10 28 22 Q20 30 12 22Z" fill="white" fillOpacity="0.85" />
                  </svg>
                </div>
              </div>
              <h1 className="text-5xl md:text-6xl font-light tracking-[0.15em] text-white drop-shadow-lg">
                AATRAL<span className="font-semibold">AI</span>
              </h1>
            </motion.div>
          )}
        </AnimatePresence>

        {/* BREATHING CIRCLE */}
        <AnimatePresence>
          {showBreathing && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="relative flex items-center justify-center mb-8"
            >
              {/* Outer pulse ring */}
              <motion.div
                animate={phase === 'inhale'
                  ? { scale: 1.6, opacity: 0.2 }
                  : { scale: 1.0, opacity: 0.08 }
                }
                transition={{ duration: 4, ease: 'easeInOut' }}
                className="absolute w-20 h-20 rounded-full bg-white"
              />
              {/* Inner orb */}
              <motion.div
                animate={phase === 'inhale'
                  ? { scale: 1.0, backgroundColor: 'rgba(255,255,255,0.45)' }
                  : { scale: 0.75, backgroundColor: 'rgba(255,255,255,0.2)' }
                }
                transition={{ duration: 4, ease: 'easeInOut' }}
                className="w-14 h-14 rounded-full relative flex items-center justify-center"
              >
                <span className="text-white text-[10px] font-bold uppercase tracking-[0.2em] whitespace-nowrap">
                  {phase === 'inhale' ? 'Breathe In' : 'Breathe Out'}
                </span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ANIMATED CAPTION */}
        <AnimatePresence>
          {showCaption && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-white/90 text-lg md:text-xl font-light leading-relaxed drop-shadow min-h-[3rem] mb-8"
            >
              {CAPTION_WORDS.slice(0, captionWord).map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="inline-block mr-1"
                >
                  {word}
                </motion.span>
              ))}
            </motion.p>
          )}
        </AnimatePresence>

        {/* CTA BUTTON */}
        <AnimatePresence>
          {showCTA && (
            <motion.button
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ scale: 1.04, backgroundColor: 'rgba(255,255,255,0.95)' }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              onClick={handleBegin}
              className="px-10 py-4 bg-white/85 backdrop-blur-md border border-white/50 text-slate-800 font-bold text-base rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.2)] tracking-wide"
            >
              Begin Your Check-in ✦
            </motion.button>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
