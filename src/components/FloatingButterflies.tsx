import React from 'react';
import { motion } from 'framer-motion';

export interface ButterflyItem {
  id: number;
  initialX: number; // percentage (0 - 100)
  initialY: number; // percentage (0 - 100)
  scale: number;
  unlocked: boolean;
  color?: string;
}

interface FloatingButterfliesProps {
  butterflies: ButterflyItem[];
  onCatch?: (id: number) => void;
  interactive?: boolean;
}

export const ButterflySvg: React.FC<{ color?: string; size?: number; glow?: boolean }> = ({
  color = '#ff2a8d',
  size = 48,
  glow = true,
}) => {
  return (
    <div
      className={`relative inline-block select-none ${glow ? 'animate-neon-pulse' : ''}`}
      style={{
        width: size,
        height: size,
        perspective: 600,
      }}
    >
      <svg
        viewBox="0 0 100 80"
        width={size}
        height={size}
        className="overflow-visible"
        style={{
          filter: glow
            ? `drop-shadow(0 0 12px ${color}) drop-shadow(0 0 20px rgba(255, 42, 141, 0.6))`
            : 'none',
        }}
      >
        <defs>
          <linearGradient id={`butterflyGrad-${color.replace('#', '')}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="30%" stopColor={color} />
            <stop offset="80%" stopColor="#9d4edd" />
            <stop offset="100%" stopColor="#240046" />
          </linearGradient>
          <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Central slender body */}
        <ellipse cx="50" cy="40" rx="2.5" ry="16" fill="#fdf0ed" />
        
        {/* Antennas */}
        <path
          d="M 49 26 Q 44 14 36 12 M 51 26 Q 56 14 64 12"
          fill="none"
          stroke="#fff"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="36" cy="12" r="1.5" fill="#ffd700" />
        <circle cx="64" cy="12" r="1.5" fill="#ffd700" />

        {/* Left Wing (3D flapping) */}
        <g className="butterfly-wing-left">
          {/* Upper left wing */}
          <path
            d="M 48 35 C 38 12, 10 15, 6 28 C 2 40, 20 54, 48 45 Z"
            fill={`url(#butterflyGrad-${color.replace('#', '')})`}
            opacity="0.92"
          />
          {/* Lower left wing */}
          <path
            d="M 48 44 C 30 48, 14 60, 22 72 C 30 82, 45 68, 48 48 Z"
            fill={`url(#butterflyGrad-${color.replace('#', '')})`}
            opacity="0.85"
          />
          {/* Inner wing veins/dots */}
          <circle cx="22" cy="32" r="3" fill="#fff" opacity="0.8" />
          <circle cx="28" cy="62" r="2.5" fill="#ffd700" opacity="0.8" />
        </g>

        {/* Right Wing (3D flapping) */}
        <g className="butterfly-wing-right">
          {/* Upper right wing */}
          <path
            d="M 52 35 C 62 12, 90 15, 94 28 C 98 40, 80 54, 52 45 Z"
            fill={`url(#butterflyGrad-${color.replace('#', '')})`}
            opacity="0.92"
          />
          {/* Lower right wing */}
          <path
            d="M 52 44 C 70 48, 86 60, 78 72 C 70 82, 55 68, 52 48 Z"
            fill={`url(#butterflyGrad-${color.replace('#', '')})`}
            opacity="0.85"
          />
          {/* Inner wing veins/dots */}
          <circle cx="78" cy="32" r="3" fill="#fff" opacity="0.8" />
          <circle cx="72" cy="62" r="2.5" fill="#ffd700" opacity="0.8" />
        </g>
      </svg>
    </div>
  );
};

export const FloatingButterflies: React.FC<FloatingButterfliesProps> = ({
  butterflies,
  onCatch,
  interactive = true,
}) => {
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {butterflies.map((b, idx) => {
        if (b.unlocked) return null;

        // Custom flight path for each butterfly
        const deltaX1 = ((idx % 2 === 0 ? 1 : -1) * 35).toFixed(0);
        const deltaX2 = ((-1) ** idx * 20).toFixed(0);
        const deltaY1 = ((-1) ** (idx + 1) * 30).toFixed(0);
        const deltaY2 = ((idx % 3 === 0 ? 1 : -1) * 25).toFixed(0);

        return (
          <motion.div
            key={b.id}
            initial={{
              left: `${b.initialX}%`,
              top: `${b.initialY}%`,
              scale: 0,
              opacity: 0,
            }}
            animate={{
              left: [
                `${b.initialX}%`,
                `calc(${b.initialX}% + ${deltaX1}px)`,
                `calc(${b.initialX}% + ${deltaX2}px)`,
                `${b.initialX}%`,
              ],
              top: [
                `${b.initialY}%`,
                `calc(${b.initialY}% + ${deltaY1}px)`,
                `calc(${b.initialY}% + ${deltaY2}px)`,
                `${b.initialY}%`,
              ],
              scale: [b.scale, b.scale * 1.15, b.scale * 0.9, b.scale],
              opacity: [0.8, 1, 0.9, 0.8],
            }}
            transition={{
              duration: 6 + (idx % 3) * 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`absolute ${interactive ? 'pointer-events-auto cursor-pointer' : ''}`}
            onClick={() => onCatch && onCatch(b.id)}
            whileHover={interactive ? { scale: b.scale * 1.35 } : undefined}
            whileTap={interactive ? { scale: 0.7 } : undefined}
            style={{
              transform: 'translate(-50%, -50%)',
            }}
            title={interactive ? 'Catch me to unlock a memory! 🦋' : undefined}
          >
            <div className="relative group p-3">
              <ButterflySvg color={b.color || '#ff2a8d'} size={48 * b.scale} />
              {interactive && (
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity bg-black/70 backdrop-blur-md text-[10px] text-pink-300 px-2 py-0.5 rounded-full border border-pink-500/30">
                  Catch me ✨
                </div>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
