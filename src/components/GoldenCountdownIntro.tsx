import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { FireworksCanvas } from './FireworksCanvas';
import { fireGrandCelebration, fireHeartConfetti, fireSparkleBurst } from '../utils/confetti';

interface GoldenCountdownIntroProps {
  onComplete: () => void;
}

const RING_RADIUS = 104;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export const GoldenCountdownIntro: React.FC<GoldenCountdownIntroProps> = ({ onComplete }) => {
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState<number>(5);
  const [revealed, setRevealed] = useState<boolean>(false);

  // Strictly timed 5-second countdown: 5 -> 4 -> 3 -> 2 -> 1 -> 0 (grand reveal)
  useEffect(() => {
    if (count > 1) {
      if (!reducedMotion) {
        fireSparkleBurst(0.5, 0.48);
      }
      const timer = window.setTimeout(() => setCount((c) => c - 1), 1000);
      return () => window.clearTimeout(timer);
    }

    if (count === 1 && !revealed) {
      if (!reducedMotion) {
        fireSparkleBurst(0.5, 0.48);
      }
      const revealTimer = window.setTimeout(() => {
        setCount(0);
        setRevealed(true);
        if (!reducedMotion) {
          fireGrandCelebration();
          fireHeartConfetti();
        }
      }, 1000);
      return () => window.clearTimeout(revealTimer);
    }
  }, [count, revealed, reducedMotion]);

  // Auto-advance smoothly ~2.6s after the grand reveal
  useEffect(() => {
    if (!revealed) return;
    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 1600 : 2600);
    return () => window.clearTimeout(doneTimer);
  }, [revealed, onComplete, reducedMotion]);

  const progress = revealed ? 1 : (5 - count) / 5;
  const dashOffset = RING_CIRCUMFERENCE * (1 - progress);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.65, ease: 'easeInOut' }}
      className="fixed inset-0 z-[96] bg-[#070707] flex flex-col items-center justify-center px-5 text-center overflow-hidden"
    >
      {/* Bright Radial Golden Light Rays */}
      <motion.div
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[680px] h-[680px] sm:w-[960px] sm:h-[960px] pointer-events-none opacity-45"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0deg, rgba(232,201,139,0.18) 14deg, transparent 28deg, rgba(212,175,112,0.14) 55deg, transparent 78deg, rgba(200,205,213,0.12) 115deg, transparent 145deg, rgba(232,201,139,0.2) 185deg, transparent 215deg, rgba(212,175,112,0.15) 265deg, transparent 300deg, rgba(232,201,139,0.16) 335deg, transparent 360deg)',
        }}
      />

      {/* Deep Cinematic Radial Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(212, 175, 112, 0.22) 0%, rgba(7, 7, 7, 0.88) 64%)',
        }}
      />

      {/* Grand Golden Fireworks at Zero */}
      {revealed && !reducedMotion && <FireworksCanvas active={true} />}

      {/* Center Stage */}
      <div className="relative z-10 flex flex-col items-center justify-center max-w-2xl w-full">
        {!revealed ? (
          <div className="relative flex flex-col items-center justify-center">
            <div className="relative w-60 h-60 sm:w-72 sm:h-72 flex items-center justify-center">
              <svg viewBox="0 0 240 240" className="w-full h-full -rotate-90 overflow-visible">
                <defs>
                  <linearGradient id="goldenCountdownGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F8F6F0" />
                    <stop offset="45%" stopColor="#E8C98B" />
                    <stop offset="100%" stopColor="#D4AF70" />
                  </linearGradient>
                </defs>

                {/* Base Platinum Track */}
                <circle
                  cx="120"
                  cy="120"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="rgba(200, 205, 213, 0.18)"
                  strokeWidth="4"
                />

                {/* Animated Golden Countdown Progress Ring */}
                <circle
                  cx="120"
                  cy="120"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="url(#goldenCountdownGrad)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={dashOffset}
                  style={{
                    transition: 'stroke-dashoffset 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
                    filter: 'drop-shadow(0 0 18px rgba(232, 201, 139, 0.85))',
                  }}
                />
              </svg>

              {/* Countdown Digit 5 -> 1 */}
              <AnimatePresence mode="wait">
                <motion.span
                  key={count}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.55 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.35 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute font-royal text-7xl sm:text-8xl font-bold text-[#E8C98B] drop-shadow-[0_0_32px_rgba(212,175,112,0.95)] select-none"
                >
                  {count}
                </motion.span>
              </AnimatePresence>
            </div>

            <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#101014]/85 border border-[#D4AF70]/45 text-[11px] font-semibold tracking-[0.22em] text-[#C8CDD5] uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#E8C98B]" />
              <span>Unakkaga Oru Magic Ready Aagudhu...</span>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.78, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="px-6 py-8 sm:px-12 sm:py-10 rounded-3xl glass-panel-glow border-2 border-[#E8C98B]/65 shadow-[0_0_90px_rgba(212,175,112,0.45)] flex flex-col items-center"
          >
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.28em] text-[#C8CDD5] uppercase mb-3">
              ✦ THE GOLDEN MOMENT IS HERE ✦
            </p>
            <h1
              className="font-handwriting font-bold text-[#E8C98B] leading-tight text-center px-2 drop-shadow-[0_0_22px_rgba(248,246,240,0.45)]"
              style={{ fontSize: 'clamp(1.65rem, 4.2vw, 3.25rem)' }}
            >
              HAPPY BIRTHDAY HASSINI! <span className="inline-block ml-1">❤️</span>
            </h1>
            <button
              type="button"
              onClick={onComplete}
              className="mt-6 px-6 py-2 rounded-full btn-platinum-silver text-[11px] font-semibold tracking-[0.18em] uppercase cursor-pointer"
            >
              Continue ✨
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};
