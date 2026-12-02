import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface LotusBloomProps {
  skipBloom?: boolean;
  onBloomReady?: () => void;
}

// Wide-spreading outer petals (fanning out nearly horizontal at ±82°!)
const OUTER_PETALS = [
  { id: 'o-l4', rotate: -82, scaleX: 1.05, scaleY: 0.92, delay: 0.95 },
  { id: 'o-r4', rotate: 82, scaleX: 1.05, scaleY: 0.92, delay: 0.95 },
  { id: 'o-l3', rotate: -64, scaleX: 1.08, scaleY: 0.98, delay: 1.1 },
  { id: 'o-r3', rotate: 64, scaleX: 1.08, scaleY: 0.98, delay: 1.1 },
  { id: 'o-l2', rotate: -45, scaleX: 1.05, scaleY: 1.02, delay: 1.25 },
  { id: 'o-r2', rotate: 45, scaleX: 1.05, scaleY: 1.02, delay: 1.25 },
];

// Middle spreading petals
const MIDDLE_PETALS = [
  { id: 'm-l2', rotate: -34, scaleX: 1.0, scaleY: 0.96, delay: 1.4 },
  { id: 'm-r2', rotate: 34, scaleX: 1.0, scaleY: 0.96, delay: 1.4 },
  { id: 'm-l1', rotate: -18, scaleX: 0.98, scaleY: 1.0, delay: 1.55 },
  { id: 'm-r1', rotate: 18, scaleX: 0.98, scaleY: 1.0, delay: 1.55 },
];

// Inner luminous petals & center crown
const INNER_PETALS = [
  { id: 'i-l1', rotate: -12, scaleX: 0.85, scaleY: 0.86, delay: 1.7 },
  { id: 'i-r1', rotate: 12, scaleX: 0.85, scaleY: 0.86, delay: 1.7 },
  { id: 'i-c', rotate: 0, scaleX: 0.9, scaleY: 0.92, delay: 1.82 },
];

// Golden stamen rays at the center
const STAMEN_ANGLES = [-28, -18, -9, 0, 9, 18, 28];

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
    }, instant ? 50 : 1850);
    return () => clearTimeout(timer);
  }, [instant, onBloomReady]);

  return (
    <div
      className="relative w-[94vw] max-w-[640px] h-[230px] sm:h-[320px] md:h-[360px] flex items-end justify-center pointer-events-none select-none overflow-visible"
      aria-hidden="true"
    >
      {/* Stage 1 & 4: Soft Golden Center Light */}
      <motion.div
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: [0.45, 0.85, 0.6], scale: [0.9, 1.15, 1] }}
        transition={{
          delay: instant ? 0 : 0.4,
          duration: 3.8,
          repeat: reducedMotion ? 0 : Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-8 w-56 h-56 sm:w-72 sm:h-72 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,244,247,0.65) 0%, rgba(216,177,140,0.45) 35%, rgba(232,62,145,0.22) 65%, transparent 85%)',
        }}
      />

      {/* Complete Large Lotus & Golden Ornamental Arch */}
      <svg
        viewBox="0 0 520 310"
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
            <stop offset="0%" stopColor="#51233F" stopOpacity="0.9" />
            <stop offset="38%" stopColor="#E83E91" stopOpacity="0.65" />
            <stop offset="78%" stopColor="#F5A6C8" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#FFF4F7" stopOpacity="0.96" />
          </linearGradient>

          <linearGradient id="lotusMidPetal" x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#B72A70" stopOpacity="0.82" />
            <stop offset="50%" stopColor="#F5A6C8" stopOpacity="0.78" />
            <stop offset="92%" stopColor="#FFF4F7" stopOpacity="0.95" />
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

        {/* STAGE 1: Fine Golden Ornamental Vines & Flourishes */}
        <motion.path
          d="M 38 286 C 24 162, 108 32, 260 22"
          fill="none"
          stroke="url(#lotusVineGold)"
          strokeWidth="2.6"
          strokeLinecap="round"
          initial={{ pathLength: instant ? 1 : 0, opacity: instant ? 0.85 : 0 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: instant ? 0.1 : 0.9, ease: 'easeOut' }}
        />
        <motion.path
          d="M 482 286 C 496 162, 412 32, 260 22"
          fill="none"
          stroke="url(#lotusVineGold)"
          strokeWidth="2.6"
          strokeLinecap="round"
          initial={{ pathLength: instant ? 1 : 0, opacity: instant ? 0.85 : 0 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: instant ? 0.1 : 0.9, ease: 'easeOut' }}
        />
        {/* Decorative Ornamental Flourishes */}
        <motion.path
          d="M 66 280 C 62 182, 126 74, 224 42"
          fill="none"
          stroke="url(#lotusVineGold)"
          strokeWidth="1.3"
          strokeLinecap="round"
          initial={{ pathLength: instant ? 1 : 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.5 }}
          transition={{ delay: instant ? 0 : 0.2, duration: instant ? 0.1 : 0.8 }}
        />
        <motion.path
          d="M 454 280 C 458 182, 394 74, 296 42"
          fill="none"
          stroke="url(#lotusVineGold)"
          strokeWidth="1.3"
          strokeLinecap="round"
          initial={{ pathLength: instant ? 1 : 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.5 }}
          transition={{ delay: instant ? 0 : 0.2, duration: instant ? 0.1 : 0.8 }}
        />

        {/* STAGE 2: Stem & Leaves */}
        <motion.g
          initial={{ opacity: instant ? 1 : 0, y: instant ? 0 : 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: instant ? 0 : 0.45, duration: instant ? 0.1 : 0.6 }}
        >
          <path d="M 260 264 L 260 306" stroke="#D8B18C" strokeWidth="4" strokeLinecap="round" />
          <path
            d="M 260 272 C 216 272, 184 260, 166 244 C 198 248, 232 256, 260 266 Z"
            fill="rgba(81, 35, 63, 0.85)"
            stroke="#D8B18C"
            strokeWidth="1.2"
          />
          <path
            d="M 260 272 C 304 272, 336 260, 354 244 C 322 248, 288 256, 260 266 Z"
            fill="rgba(81, 35, 63, 0.85)"
            stroke="#D8B18C"
            strokeWidth="1.2"
          />
        </motion.g>

        {/* STAGE 3: FULL SYMMETRICAL LOTUS BLOOM */}
        <motion.g
          animate={reducedMotion ? undefined : { scale: [1, 1.022, 1] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '260px 262px' }}
        >
          {/* Layer 1: Wide-Spreading Outer Petals */}
          {OUTER_PETALS.map((p) => (
            <motion.g
              key={p.id}
              initial={{
                rotate: instant ? p.rotate : 0,
                scaleX: instant ? p.scaleX : 0.5,
                scaleY: instant ? p.scaleY : 0.45,
                opacity: instant ? 0.92 : 0,
              }}
              animate={{
                rotate: p.rotate,
                scaleX: p.scaleX,
                scaleY: p.scaleY,
                opacity: 0.94,
              }}
              transition={{
                delay: instant ? 0 : p.delay,
                duration: instant ? 0.15 : 1.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: '260px 262px' }}
            >
              <path
                d="M 260 262 C 212 212, 212 132, 260 76 C 308 132, 308 212, 260 262 Z"
                fill="url(#lotusOuterPetal)"
                stroke="#D8B18C"
                strokeWidth="1.5"
              />
              {/* Delicate central petal vein */}
              <path
                d="M 260 250 L 260 95"
                stroke="#FFF4F7"
                strokeOpacity="0.28"
                strokeWidth="1"
              />
            </motion.g>
          ))}

          {/* Layer 2: Middle Spreading Petals */}
          {MIDDLE_PETALS.map((p) => (
            <motion.g
              key={p.id}
              initial={{
                rotate: instant ? p.rotate : 0,
                scaleX: instant ? p.scaleX : 0.5,
                scaleY: instant ? p.scaleY : 0.5,
                opacity: instant ? 0.94 : 0,
              }}
              animate={{
                rotate: p.rotate,
                scaleX: p.scaleX,
                scaleY: p.scaleY,
                opacity: 0.95,
              }}
              transition={{
                delay: instant ? 0 : p.delay,
                duration: instant ? 0.15 : 0.95,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: '260px 262px' }}
            >
              <path
                d="M 260 262 C 218 214, 220 138, 260 88 C 300 138, 302 214, 260 262 Z"
                fill="url(#lotusMidPetal)"
                stroke="#FFF4F7"
                strokeOpacity="0.7"
                strokeWidth="1.3"
              />
            </motion.g>
          ))}

          {/* Layer 3: Inner Luminous Petals */}
          {INNER_PETALS.map((p) => (
            <motion.g
              key={p.id}
              initial={{
                rotate: instant ? p.rotate : 0,
                scaleX: instant ? p.scaleX : 0.55,
                scaleY: instant ? p.scaleY : 0.55,
                opacity: instant ? 0.96 : 0,
              }}
              animate={{
                rotate: p.rotate,
                scaleX: p.scaleX,
                scaleY: p.scaleY,
                opacity: 0.96,
              }}
              transition={{
                delay: instant ? 0 : p.delay,
                duration: instant ? 0.15 : 0.85,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: '260px 262px' }}
            >
              <path
                d="M 260 262 C 226 218, 228 150, 260 104 C 292 150, 294 218, 260 262 Z"
                fill="url(#lotusInnerPetal)"
                stroke="#FFF4F7"
                strokeWidth="1.2"
              />
            </motion.g>
          ))}

          {/* Luminous Warm Golden Stamen Core */}
          <motion.g
            initial={{ opacity: instant ? 1 : 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: instant ? 0 : 1.5, duration: instant ? 0.1 : 0.8 }}
          >
            <circle cx="260" cy="215" r="38" fill="url(#lotusGoldenCenter)" />
            {STAMEN_ANGLES.map((ang) => (
              <g key={ang} transform={`rotate(${ang} 260 250)`}>
                <line
                  x1="260"
                  y1="246"
                  x2="260"
                  y2="188"
                  stroke="#F5D061"
                  strokeWidth="1.4"
                  strokeOpacity="0.85"
                />
                <circle cx="260" cy="186" r="2.2" fill="#FFF4F7" />
              </g>
            ))}
          </motion.g>
        </motion.g>
      </svg>
    </div>
  );
};
