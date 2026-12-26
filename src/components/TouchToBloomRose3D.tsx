import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

export const TouchToBloomRose3D: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [bloomed, setBloomed] = useState(false);

  return (
    <div className="flex flex-col items-center my-2">
      <button
        type="button"
        onClick={() => setBloomed(true)}
        className="group relative flex flex-col items-center justify-center p-2 rounded-2xl bg-[#101014]/70 border border-[#D4AF70]/40 hover:border-[#E8C98B] shadow-[0_10px_28px_rgba(0,0,0,0.55)] cursor-pointer touch-manipulation"
        aria-label="Touch to bloom golden rose"
      >
        <svg width="76" height="86" viewBox="0 0 80 90" className="overflow-visible">
          <defs>
            <linearGradient id="roseGoldPetal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F8F6F0" />
              <stop offset="45%" stopColor="#E8C98B" />
              <stop offset="100%" stopColor="#E8A2B8" />
            </linearGradient>
            <linearGradient id="stemGold" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#D4AF70" />
              <stop offset="100%" stopColor="#4B6043" />
            </linearGradient>
          </defs>

          {/* Green-Gold Stem & Leaves */}
          <path d="M40 44 Q41 65 40 86" stroke="url(#stemGold)" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M40 66 Q26 60 22 68 Q30 74 40 70 Z" fill="#5F7A52" stroke="#D4AF70" strokeWidth="0.7" />
          <path d="M40 58 Q54 52 58 60 Q50 66 40 62 Z" fill="#5F7A52" stroke="#D4AF70" strokeWidth="0.7" />

          {/* Outer Petals */}
          <motion.path
            d="M40 44 C26 40, 18 22, 32 16 C37 22, 38 34, 40 44 Z"
            fill="url(#roseGoldPetal)"
            stroke="#C8CDD5"
            strokeWidth="0.6"
            animate={{ rotate: bloomed ? -26 : -4, scale: bloomed ? 1.12 : 0.92 }}
            transition={{ duration: reducedMotion ? 0.2 : 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: '40px 44px' }}
          />
          <motion.path
            d="M40 44 C54 40, 62 22, 48 16 C43 22, 42 34, 40 44 Z"
            fill="url(#roseGoldPetal)"
            stroke="#C8CDD5"
            strokeWidth="0.6"
            animate={{ rotate: bloomed ? 26 : 4, scale: bloomed ? 1.12 : 0.92 }}
            transition={{ duration: reducedMotion ? 0.2 : 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: '40px 44px' }}
          />

          {/* Middle Petals */}
          <motion.path
            d="M40 44 C30 38, 26 20, 36 14 C40 20, 40 32, 40 44 Z"
            fill="#E8C98B"
            stroke="#F8F6F0"
            strokeWidth="0.6"
            animate={{ rotate: bloomed ? -14 : -1, scale: bloomed ? 1.06 : 0.95 }}
            transition={{ duration: reducedMotion ? 0.2 : 0.85, delay: 0.1 }}
            style={{ transformOrigin: '40px 44px' }}
          />
          <motion.path
            d="M40 44 C50 38, 54 20, 44 14 C40 20, 40 32, 40 44 Z"
            fill="#E8A2B8"
            stroke="#F8F6F0"
            strokeWidth="0.6"
            animate={{ rotate: bloomed ? 14 : 1, scale: bloomed ? 1.06 : 0.95 }}
            transition={{ duration: reducedMotion ? 0.2 : 0.85, delay: 0.1 }}
            style={{ transformOrigin: '40px 44px' }}
          />

          {/* Center Rose Bud Core */}
          <motion.ellipse
            cx="40"
            cy="28"
            rx={bloomed ? 8 : 6}
            ry={bloomed ? 11 : 12}
            fill="#D4AF70"
            stroke="#F8F6F0"
            strokeWidth="0.7"
          />
        </svg>

        <span className="text-[11px] font-semibold text-[#E8C98B] mt-0.5">
          {bloomed ? 'Bloomed for Hassini 🌹' : 'Touch to bloom rose 🌹'}
        </span>
      </button>

      {bloomed && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#070707]/80 border border-[#D4AF70]/45"
        >
          <span className="font-handwriting text-base sm:text-lg text-[#F8F6F0]">
            Unakkaga indha chinna rose, Hassini! 🌹❤️
          </span>
          <button
            type="button"
            onClick={() => setBloomed(false)}
            className="p-1 text-[#C8CDD5] hover:text-[#E8C98B] cursor-pointer"
            title="Replay rose bloom"
            aria-label="Replay rose bloom"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}
    </div>
  );
};
