import React, { useEffect, useMemo, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

type ConfettiShape = 'petal-rose' | 'petal-gold' | 'diamond' | 'star' | 'heart' | 'sparkle';

interface ConfettiPiece {
  id: number;
  leftPct: number;
  durationSec: number;
  delaySec: number;
  driftPx: number;
  shape: ConfettiShape;
  color: string;
  scale: number;
}

interface MetallicConfettiProps {
  boosted?: boolean;
  zIndexClass?: string;
}

const SHAPES: ConfettiShape[] = ['petal-rose', 'diamond', 'heart', 'petal-gold', 'star', 'sparkle'];
const COLORS = ['#D4AF70', '#E8C98B', '#C8CDD5', '#F8F6F0', '#E8A2B8'];

export const MetallicConfetti: React.FC<MetallicConfettiProps> = ({
  boosted = false,
  zIndexClass = 'z-[11]',
}) => {
  const reducedMotion = useReducedMotion();
  const [tabVisible, setTabVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    const onResize = () => setIsMobile(window.innerWidth < 640);
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const count = boosted ? (isMobile ? 16 : 26) : isMobile ? 10 : 18;

  const pieces = useMemo<ConfettiPiece[]>(() => {
    return Array.from({ length: count }, (_, idx) => {
      const shape = SHAPES[idx % SHAPES.length];
      const color = COLORS[idx % COLORS.length];
      return {
        id: idx,
        leftPct: (idx * 100) / count + ((idx % 3) * 2.1),
        durationSec: boosted ? 5.5 + (idx % 4) * 1.1 : 8.5 + (idx % 5) * 1.4,
        delaySec: -(idx * 0.85),
        driftPx: (idx % 2 === 0 ? 1 : -1) * (14 + (idx % 4) * 9),
        shape,
        color,
        scale: 0.78 + (idx % 3) * 0.18,
      };
    });
  }, [count, boosted]);

  if (reducedMotion || !tabVisible) return null;

  return (
    <div
      className={`fixed inset-0 pointer-events-none overflow-hidden ${zIndexClass}`}
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <div
          key={p.id}
          className="metallic-confetti-piece absolute -top-6"
          style={
            {
              left: `${Math.min(96, p.leftPct)}%`,
              '--fall-duration': `${p.durationSec}s`,
              '--fall-delay': `${p.delaySec}s`,
              '--drift-x': `${p.driftPx}px`,
              transform: `scale(${p.scale})`,
            } as React.CSSProperties
          }
        >
          {p.shape === 'petal-rose' && (
            <svg width="13" height="13" viewBox="0 0 16 16">
              <path
                d="M8 1 C12 3, 15 8, 11 13 C9 15, 5 14, 3 10 C1 6, 4 2, 8 1 Z"
                fill="#E8A2B8"
                fillOpacity="0.82"
              />
            </svg>
          )}
          {p.shape === 'petal-gold' && (
            <svg width="12" height="12" viewBox="0 0 16 16">
              <path
                d="M8 1 C12 3, 14 8, 10 13 C8 15, 4 13, 3 9 C2 5, 5 2, 8 1 Z"
                fill="#E8C98B"
                fillOpacity="0.78"
              />
            </svg>
          )}
          {p.shape === 'diamond' && (
            <span
              className="block w-2 h-2 rotate-45"
              style={{
                background: p.color,
                boxShadow: `0 0 7px ${p.color}`,
              }}
            />
          )}
          {p.shape === 'star' && (
            <svg width="10" height="10" viewBox="0 0 12 12">
              <path
                d="M6 0.5 L7.5 4.2 L11.5 4.5 L8.4 7.1 L9.4 11 L6 8.9 L2.6 11 L3.6 7.1 L0.5 4.5 L4.5 4.2 Z"
                fill={p.color}
              />
            </svg>
          )}
          {p.shape === 'heart' && (
            <svg width="10" height="10" viewBox="0 0 12 12">
              <path
                d="M6 10.5 C6 10.5 1 7.2 1 3.8 C1 2.1 2.4 1 3.9 1 C4.9 1 5.6 1.5 6 2.2 C6.4 1.5 7.1 1 8.1 1 C9.6 1 11 2.1 11 3.8 C11 7.2 6 10.5 6 10.5 Z"
                fill={p.color}
              />
            </svg>
          )}
          {p.shape === 'sparkle' && (
            <svg width="11" height="11" viewBox="0 0 14 14">
              <path
                d="M7 0 L8.4 5.6 L14 7 L8.4 8.4 L7 14 L5.6 8.4 L0 7 L5.6 5.6 Z"
                fill={p.color}
              />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
};
