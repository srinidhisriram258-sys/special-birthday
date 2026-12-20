import React, { useEffect, useMemo, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

type ConfettiShape = 'foil-rect' | 'silver-strip' | 'diamond' | 'star' | 'heart' | 'curl';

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

const SHAPES: ConfettiShape[] = ['foil-rect', 'silver-strip', 'diamond', 'star', 'heart', 'curl'];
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
          {p.shape === 'foil-rect' && (
            <span
              className="block w-2.5 h-1.5 rounded-[1px]"
              style={{
                background: 'linear-gradient(135deg, #F3DCAA, #D4AF70)',
                boxShadow: '0 0 6px rgba(212, 175, 112, 0.55)',
              }}
            />
          )}
          {p.shape === 'silver-strip' && (
            <span
              className="block w-1.5 h-3 rounded-[1px]"
              style={{
                background: 'linear-gradient(180deg, #F8F6F0, #C8CDD5)',
                boxShadow: '0 0 6px rgba(200, 205, 213, 0.55)',
              }}
            />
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
          {p.shape === 'curl' && (
            <svg width="11" height="12" viewBox="0 0 12 14" fill="none">
              <path
                d="M3 1 C9 3, 2 6, 8 9 C11 10.5, 6 13, 4 13"
                stroke={p.color}
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
};
