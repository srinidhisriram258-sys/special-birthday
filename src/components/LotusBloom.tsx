import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface LotusBloomProps {
  onBloomReady?: () => void;
}

const OUTER_PETALS = [
  { id: 'o-l3', rotate: -66, scale: 0.88, delay: 1.15 },
  { id: 'o-r3', rotate: 66, scale: 0.88, delay: 1.15 },
  { id: 'o-l2', rotate: -46, scale: 0.95, delay: 1.3 },
  { id: 'o-r2', rotate: 46, scale: 0.95, delay: 1.3 },
  { id: 'o-l1', rotate: -26, scale: 1.0, delay: 1.45 },
  { id: 'o-r1', rotate: 26, scale: 1.0, delay: 1.45 },
];

const INNER_PETALS = [
  { id: 'i-l2', rotate: -34, scale: 0.82, delay: 1.65 },
  { id: 'i-r2', rotate: 34, scale: 0.82, delay: 1.65 },
  { id: 'i-l1', rotate: -15, scale: 0.9, delay: 1.8 },
  { id: 'i-r1', rotate: 15, scale: 0.9, delay: 1.8 },
  { id: 'i-c', rotate: 0, scale: 0.96, delay: 1.95 },
];

export const LotusBloom: React.FC<LotusBloomProps> = ({ onBloomReady }) => {
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      onBloomReady?.();
    }, reducedMotion ? 100 : 1400);
    return () => clearTimeout(timer);
  }, [onBloomReady, reducedMotion]);

  return (
    <div
      className="relative w-full max-w-[360px] sm:max-w-[440px] h-[190px] sm:h-[225px] flex items-end justify-center pointer-events-none select-none overflow-visible"
      aria-hidden="true"
    >
      {/* Stage 4: Soft Golden Core Light Burst */}
      <motion.div
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: [0.35, 0.75, 0.55], scale: [0.85, 1.15, 1] }}
        transition={{
          delay: reducedMotion ? 0 : 1.7,
          duration: 3.2,
          repeat: reducedMotion ? 0 : Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-6 w-44 h-44 sm:w-56 sm:h-56 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,244,247,0.55) 0%, rgba(216,177,140,0.4) 38%, rgba(232,62,145,0.22) 68%, transparent 85%)',
        }}
      />

      {/* Stage 1: Glowing Golden Circular Vine Arch (SVG path draw) */}
      <svg
        viewBox="0 0 360 210"
        className="absolute inset-0 w-full h-full overflow-visible"
        style={{
          filter:
            'drop-shadow(0 0 10px rgba(216, 177, 140, 0.75)) drop-shadow(0 0 22px rgba(245, 208, 97, 0.35))',
        }}
      >
        <defs>
          <linearGradient id="vineGoldGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9E7650" />
            <stop offset="45%" stopColor="#D8B18C" />
            <stop offset="75%" stopColor="#FFF4F7" />
            <stop offset="100%" stopColor="#D8B18C" />
          </linearGradient>

          <linearGradient id="petalOuterGrad" x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#51233F" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#E83E91" stopOpacity="0.82" />
            <stop offset="85%" stopColor="#F5A6C8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FFF4F7" stopOpacity="0.98" />
          </linearGradient>

          <linearGradient id="petalInnerGrad" x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#D8B18C" stopOpacity="0.92" />
            <stop offset="45%" stopColor="#F5A6C8" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#FFF4F7" stopOpacity="0.98" />
          </linearGradient>

          <radialGradient id="lotusCoreGlow" cx="50%" cy="60%" r="55%">
            <stop offset="0%" stopColor="#FFF4F7" />
            <stop offset="50%" stopColor="#F5D061" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#E83E91" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Left & Right Golden Vine Arches */}
        <motion.path
          d="M 28 196 C 18 110, 74 28, 180 22"
          fill="none"
          stroke="url(#vineGoldGrad)"
          strokeWidth="2.4"
          strokeLinecap="round"
          initial={{ pathLength: reducedMotion ? 1 : 0, opacity: reducedMotion ? 0.85 : 0 }}
          animate={{ pathLength: 1, opacity: 0.88 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />
        <motion.path
          d="M 332 196 C 342 110, 286 28, 180 22"
          fill="none"
          stroke="url(#vineGoldGrad)"
          strokeWidth="2.4"
          strokeLinecap="round"
          initial={{ pathLength: reducedMotion ? 1 : 0, opacity: reducedMotion ? 0.85 : 0 }}
          animate={{ pathLength: 1, opacity: 0.88 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />
        {/* Delicate Secondary Vine Flourishes */}
        <motion.path
          d="M 48 190 C 44 128, 86 58, 152 36"
          fill="none"
          stroke="url(#vineGoldGrad)"
          strokeWidth="1.2"
          strokeLinecap="round"
          initial={{ pathLength: reducedMotion ? 1 : 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.55 }}
          transition={{ delay: 0.25, duration: 1.0, ease: 'easeOut' }}
        />
        <motion.path
          d="M 312 190 C 316 128, 274 58, 208 36"
          fill="none"
          stroke="url(#vineGoldGrad)"
          strokeWidth="1.2"
          strokeLinecap="round"
          initial={{ pathLength: reducedMotion ? 1 : 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.55 }}
          transition={{ delay: 0.25, duration: 1.0, ease: 'easeOut' }}
        />

        {/* Stage 2: Stem & Leaves */}
        <motion.g
          initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reducedMotion ? 0 : 0.45, duration: 0.7 }}
        >
          <path d="M 180 184 L 180 212" stroke="#D8B18C" strokeWidth="3.2" strokeLinecap="round" />
          <path
            d="M 180 192 C 148 190, 128 180, 118 168 C 138 170, 162 178, 180 186 Z"
            fill="rgba(81, 35, 63, 0.85)"
            stroke="#D8B18C"
            strokeWidth="1"
          />
          <path
            d="M 180 192 C 212 190, 232 180, 242 168 C 222 170, 198 178, 180 186 Z"
            fill="rgba(81, 35, 63, 0.85)"
            stroke="#D8B18C"
            strokeWidth="1"
          />
        </motion.g>

        {/* Stage 3 & 4: Layered 3D Lotus Petals with Subtle Breathing */}
        <motion.g
          animate={reducedMotion ? undefined : { scale: [1, 1.022, 1] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '180px 182px' }}
        >
          {/* Outer Spreading Petals */}
          {OUTER_PETALS.map((p) => (
            <motion.g
              key={p.id}
              initial={{
                rotate: reducedMotion ? p.rotate : 0,
                scale: reducedMotion ? p.scale : 0.35,
                opacity: reducedMotion ? 0.92 : 0,
              }}
              animate={{ rotate: p.rotate, scale: p.scale, opacity: 0.94 }}
              transition={{
                delay: reducedMotion ? 0 : p.delay,
                duration: 1.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: '180px 182px' }}
            >
              <path
                d="M 180 182 C 150 144, 150 96, 180 62 C 210 96, 210 144, 180 182 Z"
                fill="url(#petalOuterGrad)"
                stroke="#D8B18C"
                strokeWidth="1.25"
              />
            </motion.g>
          ))}

          {/* Inner Luminous Petals */}
          {INNER_PETALS.map((p) => (
            <motion.g
              key={p.id}
              initial={{
                rotate: reducedMotion ? p.rotate : 0,
                scale: reducedMotion ? p.scale : 0.45,
                opacity: reducedMotion ? 0.96 : 0,
              }}
              animate={{ rotate: p.rotate, scale: p.scale, opacity: 0.96 }}
              transition={{
                delay: reducedMotion ? 0 : p.delay,
                duration: 0.95,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: '180px 182px' }}
            >
              <path
                d="M 180 182 C 156 146, 158 104, 180 74 C 202 104, 204 146, 180 182 Z"
                fill="url(#petalInnerGrad)"
                stroke="#FFF4F7"
                strokeWidth="1.1"
              />
            </motion.g>
          ))}

          {/* Golden Core Glow */}
          <motion.circle
            cx="180"
            cy="148"
            r="26"
            fill="url(#lotusCoreGlow)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ delay: reducedMotion ? 0 : 1.5, duration: 0.8 }}
          />
        </motion.g>
      </svg>
    </div>
  );
};
