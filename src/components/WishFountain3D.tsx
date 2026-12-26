import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const WISHES = [
  'Eppovume happy-ah iru, Hassini! ❤️',
  'Un dreams ellame nijamaaganum! ✨',
  'Un life full-ah happiness irukkanum! 🥹',
  'Un sirippu eppovume ippadiye irukkanum di! ❤️',
];

export const WishFountain3D: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [activated, setActivated] = useState(false);
  const [wishIdx, setWishIdx] = useState(0);

  const handleActivateOrNext = () => {
    if (!activated) {
      setActivated(true);
    } else {
      setWishIdx((i) => (i + 1) % WISHES.length);
    }
  };

  return (
    <div className="mt-6 w-full p-4 sm:p-5 rounded-3xl bg-[#070707]/75 border border-[#D4AF70]/45 shadow-[0_18px_45px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(248,246,240,0.2)] flex flex-col items-center relative overflow-hidden">
      {/* Subtle Shooting Star */}
      {!reducedMotion && (
        <motion.div
          animate={{ x: [-40, 240], y: [-10, 40], opacity: [0, 0.9, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 4 }}
          className="absolute top-3 left-4 w-12 h-[1.5px] bg-gradient-to-r from-transparent via-[#E8C98B] to-[#F8F6F0] rotate-12 pointer-events-none"
        />
      )}

      <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold tracking-[0.2em] text-[#E8C98B] uppercase mb-2">
        <Sparkles className="w-3.5 h-3.5 text-[#D4AF70]" />
        <span>Magical Wish Fountain</span>
      </div>

      {/* Prominent Circular Champagne-Gold & Platinum-Silver 3D Fountain */}
      <div
        onClick={handleActivateOrNext}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleActivateOrNext();
          }
        }}
        className="relative mx-auto w-60 sm:w-68 h-44 flex flex-col items-center justify-end cursor-pointer mb-3 select-none focus:outline-none"
        aria-label="Interactive Wish Fountain"
      >
        {/* Heart-Shaped Water Streams, Petals & Droplets */}
        {activated && !reducedMotion && (
          <div className="absolute inset-x-0 top-0 h-28 pointer-events-none">
            <motion.span
              animate={{ y: [26, -16], opacity: [0, 1, 0], scale: [0.8, 1.15, 0.9] }}
              transition={{ duration: 1.7, repeat: Infinity, ease: 'easeOut' }}
              className="absolute left-1/2 -translate-x-1/2 top-5 text-xl drop-shadow-[0_0_10px_rgba(232,162,184,0.85)]"
            >
              💖
            </motion.span>
            <motion.span
              animate={{ y: [28, -10], x: [-8, -32], opacity: [0, 0.9, 0] }}
              transition={{ duration: 2.0, repeat: Infinity, ease: 'easeOut', delay: 0.2 }}
              className="absolute left-1/2 top-8 text-sm text-[#C8CDD5]"
            >
              💧
            </motion.span>
            <motion.span
              animate={{ y: [28, -10], x: [8, 32], opacity: [0, 0.9, 0] }}
              transition={{ duration: 2.0, repeat: Infinity, ease: 'easeOut', delay: 0.5 }}
              className="absolute left-1/2 top-8 text-sm text-[#C8CDD5]"
            >
              💧
            </motion.span>
            <motion.span
              animate={{ y: [22, -14], x: [-16, -40], opacity: [0, 0.85, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut', delay: 0.35 }}
              className="absolute left-1/2 top-9 text-xs text-[#E8A2B8]"
            >
              🌸
            </motion.span>
            <motion.span
              animate={{ y: [22, -14], x: [16, 40], opacity: [0, 0.85, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut', delay: 0.7 }}
              className="absolute left-1/2 top-9 text-xs text-[#E8C98B]"
            >
              ✨
            </motion.span>
          </div>
        )}

        {/* Glowing Central Heart Above Tier */}
        <motion.div
          animate={
            activated && !reducedMotion
              ? { y: [0, -5, 0], scale: [1, 1.12, 1] }
              : undefined
          }
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-0.5 text-lg z-20 drop-shadow-[0_0_14px_rgba(212,175,112,0.9)]"
        >
          💛
        </motion.div>

        {/* Carved Champagne-Gold Fountain Tier */}
        <div className="w-28 h-8 rounded-t-full bg-gradient-to-b from-[#F3DCAA] via-[#D4AF70] to-[#8C682B] border border-[#F8F6F0]/65 shadow-[0_0_24px_rgba(212,175,112,0.5)] z-10" />

        {/* Platinum-Silver Flowing Water Basin + Ripples */}
        <div className="relative w-56 h-16 -mt-2 rounded-[50%] bg-gradient-to-b from-[#C8CDD5]/50 via-[#101014]/88 to-[#070707] border-2 border-[#D4AF70]/80 shadow-[0_0_36px_rgba(200,205,213,0.38)] flex items-center justify-center overflow-hidden">
          {activated && !reducedMotion && (
            <>
              <motion.span
                animate={{ scale: [0.5, 1.45], opacity: [0.85, 0] }}
                transition={{ duration: 1.7, repeat: Infinity }}
                className="absolute w-32 h-8 rounded-[50%] border border-[#C8CDD5]/75"
              />
              <motion.span
                animate={{ scale: [0.5, 1.45], opacity: [0.75, 0] }}
                transition={{ duration: 1.7, repeat: Infinity, delay: 0.7 }}
                className="absolute w-32 h-8 rounded-[50%] border border-[#E8C98B]/65"
              />
            </>
          )}
        </div>
      </div>

      {/* Distinct Wish Display */}
      <AnimatePresence mode="wait">
        {activated ? (
          <motion.div
            key={wishIdx}
            initial={
              wishIdx === 0
                ? { opacity: 0, y: 12 }
                : wishIdx === 1
                  ? { opacity: 0, scale: 0.88 }
                  : wishIdx === 2
                    ? { opacity: 0, x: -14 }
                    : { opacity: 0, x: 14 }
            }
            animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-3 px-4 py-2.5 rounded-2xl bg-[#101014]/90 border border-[#D4AF70]/45 max-w-sm w-full"
          >
            <p className="font-handwriting text-xl sm:text-2xl text-[#F8F6F0] leading-snug">
              {WISHES[wishIdx]}
            </p>
          </motion.div>
        ) : (
          <p className="text-xs text-[#C8CDD5] mb-3">
            Fountain-ah tap panni oru birthday wish kelu, Hassini ✨
          </p>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={handleActivateOrNext}
        className="px-5 py-2 rounded-full btn-neon-pink text-[11px] sm:text-xs font-bold tracking-wider uppercase cursor-pointer touch-manipulation"
      >
        {activated ? 'Make Another Wish ⛲' : 'Tap Wish Fountain ✨'}
      </button>
    </div>
  );
};
