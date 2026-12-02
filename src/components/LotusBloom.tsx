import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface LotusBloomProps {
  skipBloom?: boolean;
  onBloomReady?: () => void;
}

// 8 Wide-spreading outer petals (fanning out all the way to ±88°)
const OUTER_PETALS = [
  { id: 'o-l4', rotate: -88, scaleX: 1.12, scaleY: 0.9, delay: 0.75 },
  { id: 'o-r4', rotate: 88, scaleX: 1.12, scaleY: 0.9, delay: 0.75 },
  { id: 'o-l3', rotate: -70, scaleX: 1.12, scaleY: 0.98, delay: 0.9 },
  { id: 'o-r3', rotate: 70, scaleX: 1.12, scaleY: 0.98, delay: 0.9 },
  { id: 'o-l2', rotate: -50, scaleX: 1.08, scaleY: 1.04, delay: 1.05 },
  { id: 'o-r2', rotate: 50, scaleX: 1.08, scaleY: 1.04, delay: 1.05 },
  { id: 'o-l1', rotate: -30, scaleX: 1.04, scaleY: 1.06, delay: 1.15 },
  { id: 'o-r1', rotate: 30, scaleX: 1.04, scaleY: 1.06, delay: 1.15 },
];

// 6 Middle spreading petals
const MIDDLE_PETALS = [
  { id: 'm-l3', rotate: -56, scaleX: 1.02, scaleY: 0.94, delay: 1.25 },
  { id: 'm-r3', rotate: 56, scaleX: 1.02, scaleY: 0.94, delay: 1.25 },
  { id: 'm-l2', rotate: -36, scaleX: 1.0, scaleY: 0.98, delay: 1.4 },
  { id: 'm-r2', rotate: 36, scaleX: 1.0, scaleY: 0.98, delay: 1.4 },
  { id: 'm-l1', rotate: -18, scaleX: 0.96, scaleY: 1.0, delay: 1.52 },
  { id: 'm-r1', rotate: 18, scaleX: 0.96, scaleY: 1.0, delay: 1.52 },
];

// 5 Inner luminous petals
const INNER_PETALS = [
  { id: 'i-l2', rotate: -24, scaleX: 0.88, scaleY: 0.84, delay: 1.62 },
  { id: 'i-r2', rotate: 24, scaleX: 0.88, scaleY: 0.84, delay: 1.62 },
  { id: 'i-l1', rotate: -11, scaleX: 0.86, scaleY: 0.88, delay: 1.72 },
  { id: 'i-r1', rotate: 11, scaleX: 0.86, scaleY: 0.88, delay: 1.72 },
  { id: 'i-c', rotate: 0, scaleX: 0.88, scaleY: 0.9, delay: 1.82 },
];

const STAMEN_ANGLES = [-36, -24, -12, 0, 12, 24, 36];

export const LotusBloom: React.FC<LotusBloomProps> = ({ skipBloom = false, onBloomReady }) => {
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const instant = skipBloom || reducedMotion;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      onBloomReady?.();
    }, instant ? 40 : 1950);
    return () => clearTimeout(timer);
  }, [instant, onBloomReady]);

  return (
    <div
      className="relative w-[94vw] max-w-[680px] h-[220px] sm:h-[300px] md:h-[340px] flex items-end justify-center pointer-events-none select-none overflow-visible"
      aria-hidden="true"
    >
      {/* Golden Core Halo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: [0.45, 0.85, 0.6], scale: [0.9, 1.15, 1] }}
        transition={{
          delay: instant ? 0 : 0.4,
          duration: 3.8,
          repeat: reducedMotion ? 0 : Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-6 w-60 h-60 sm:w-80 sm:h-80 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,244,247,0.65) 0%, rgba(216,177,140,0.45) 35%, rgba(232,62,145,0.22) 65%, transparent 85%)',
        }}
      />

      <svg
        viewBox="0 0 560 300"
        className="w-full h-full overflow-visible"
        style={{
          filter:
            'drop-shadow(0 0 14px rgba(216, 177, 140, 0.55)) drop-shadow(0 0 28px rgba(232, 62, 145, 0.25))',
        }}
      >
        <defs>
          <linearGradient id="lotusVineGold" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9E7650" />
            <stop offset="45%" stopColor="#D8B18C" />
            <stop offset="75%" stopColor="#FFF4F7" />
            <stop offset="100%" stopColor="#D8B18C" />
          </linearGradient>

          <linearGradient id="lotusOuterPetal" x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#51233F" stopOpacity="0.92" />
            <stop offset="35%" stopColor="#E83E91" stopOpacity="0.68" />
            <stop offset="76%" stopColor="#F5A6C8" stopOpacity="0.84" />
            <stop offset="100%" stopColor="#FFF4F7" stopOpacity="0.96" />
          </linearGradient>

          <linearGradient id="lotusMidPetal" x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#B72A70" stopOpacity="0.82" />
            <stop offset="48%" stopColor="#F5A6C8" stopOpacity="0.8" />
            <stop offset="92%" stopColor="#FFF4F7" stopOpacity="0.96" />
          </linearGradient>

          <linearGradient id="lotusInnerPetal" x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#D8B18C" stopOpacity="0.92" />
            <stop offset="45%" stopColor="#F5A6C8" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#FFF4F7" stopOpacity="0.98" />
          </linearGradient>

          <radialGradient id="lotusGoldenCenter" cx="50%" cy="65%" r="55%">
            <stop offset="0%" stopColor="#FFF4F7" />
            <stop offset="45%" stopColor="#F5D061" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#E83E91" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Stage 1: Golden Ornamental Vines */}
        <motion.path
          d="M 40 280 C 26 155, 118 28, 280 20"
          fill="none"
          stroke="url(#lotusVineGold)"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: instant ? 1 : 0, opacity: instant ? 0.85 : 0 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: instant ? 0.1 : 0.8, ease: 'easeOut' }}
        />
        <motion.path
          d="M 520 280 C 534 155, 442 28, 280 20"
          fill="none"
          stroke="url(#lotusVineGold)"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: instant ? 1 : 0, opacity: instant ? 0.85 : 0 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: instant ? 0.1 : 0.8, ease: 'easeOut' }}
        />

        {/* Stage 2: Stem & Leaves */}
        <motion.g
          initial={{ opacity: instant ? 1 : 0, y: instant ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: instant ? 0 : 0.35, duration: instant ? 0.1 : 0.55 }}
        >
          <path d="M 280 258 L 280 300" stroke="#D8B18C" strokeWidth="4" strokeLinecap="round" />
          <path
            d="M 280 266 C 232 266, 198 254, 178 238 C 212 242, 248 250, 280 260 Z"
            fill="rgba(81, 35, 63, 0.85)"
            stroke="#D8B18C"
            strokeWidth="1.2"
          />
          <path
            d="M 280 266 C 328 266, 362 254, 382 238 C 348 242, 312 250, 280 260 Z"
            fill="rgba(81, 35, 63, 0.85)"
            stroke="#D8B18C"
            strokeWidth="1.2"
          />
        </motion.g>

        {/* Stage 3 & 4: Full Wide-Open 19-Petal Symmetrical Lotus */}
        <motion.g
          animate={reducedMotion ? undefined : { scale: [1, 1.022, 1] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '280px 256px' }}
        >
          {OUTER_PETALS.map((p) => (
            <motion.g
              key={p.id}
              initial={{
                rotate: instant ? p.rotate : 0,
                scaleX: instant ? p.scaleX : 0.45,
                scaleY: instant ? p.scaleY : 0.45,
                opacity: instant ? 0.92 : 0,
              }}
              animate={{ rotate: p.rotate, scaleX: p.scaleX, scaleY: p.scaleY, opacity: 0.94 }}
              transition={{
                delay: instant ? 0 : p.delay,
                duration: instant ? 0.12 : 0.95,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: '280px 256px' }}
            >
              <path
                d="M 280 256 C 228 206, 228 124, 280 68 C 332 124, 332 206, 280 256 Z"
                fill="url(#lotusOuterPetal)"
                stroke="#D8B18C"
                strokeWidth="1.5"
              />
              <path d="M 280 244 L 280 88" stroke="#FFF4F7" strokeOpacity="0.26" strokeWidth="1" />
            </motion.g>
          ))}

          {MIDDLE_PETALS.map((p) => (
            <motion.g
              key={p.id}
              initial={{
                rotate: instant ? p.rotate : 0,
                scaleX: instant ? p.scaleX : 0.5,
                scaleY: instant ? p.scaleY : 0.5,
                opacity: instant ? 0.94 : 0,
              }}
              animate={{ rotate: p.rotate, scaleX: p.scaleX, scaleY: p.scaleY, opacity: 0.95 }}
              transition={{
                delay: instant ? 0 : p.delay,
                duration: instant ? 0.12 : 0.9,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: '280px 256px' }}
            >
              <path
                d="M 280 256 C 236 208, 238 134, 280 82 C 322 134, 324 208, 280 256 Z"
                fill="url(#lotusMidPetal)"
                stroke="#FFF4F7"
                strokeOpacity="0.72"
                strokeWidth="1.3"
              />
            </motion.g>
          ))}

          {INNER_PETALS.map((p) => (
            <motion.g
              key={p.id}
              initial={{
                rotate: instant ? p.rotate : 0,
                scaleX: instant ? p.scaleX : 0.55,
                scaleY: instant ? p.scaleY : 0.55,
                opacity: instant ? 0.96 : 0,
              }}
              animate={{ rotate: p.rotate, scaleX: p.scaleX, scaleY: p.scaleY, opacity: 0.96 }}
              transition={{
                delay: instant ? 0 : p.delay,
                duration: instant ? 0.12 : 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: '280px 256px' }}
            >
              <path
                d="M 280 256 C 244 212, 246 146, 280 100 C 314 146, 316 212, 280 256 Z"
                fill="url(#lotusInnerPetal)"
                stroke="#FFF4F7"
                strokeWidth="1.2"
              />
            </motion.g>
          ))}

          {/* Luminous Golden Stamen Center */}
          <motion.g
            initial={{ opacity: instant ? 1 : 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: instant ? 0 : 1.4, duration: instant ? 0.1 : 0.7 }}
          >
            <circle cx="280" cy="210" r="42" fill="url(#lotusGoldenCenter)" />
            {STAMEN_ANGLES.map((ang) => (
              <g key={ang} transform={`rotate(${ang} 280 246)`}>
                <line
                  x1="280"
                  y1="242"
                  x2="280"
                  y2="180"
                  stroke="#F5D061"
                  strokeWidth="1.5"
                  strokeOpacity="0.88"
                />
                <circle cx="280" cy="178" r="2.4" fill="#FFF4F7" />
              </g>
            ))}
          </motion.g>
        </motion.g>
      </svg>
    </div>
  );
};
