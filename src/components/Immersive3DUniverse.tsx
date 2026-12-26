import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { LuxuryButterflies } from './LuxuryButterflies';
import { MetallicConfetti } from './MetallicConfetti';

interface ForegroundObject {
  id: string;
  kind: 'heart' | 'petal';
  positionClass: string;
  size: number;
  color: string;
  glow: string;
  duration: number;
  delay: number;
}

const FOREGROUND_OBJECTS: ForegroundObject[] = [
  {
    id: 'fg-heart-tl',
    kind: 'heart',
    positionClass: 'top-[10%] left-[2.5%] sm:left-[4%]',
    size: 20,
    color: '#D4AF70',
    glow: 'rgba(212, 175, 112, 0.65)',
    duration: 9.5,
    delay: 0,
  },
  {
    id: 'fg-petal-tr',
    kind: 'petal',
    positionClass: 'top-[24%] right-[3%] sm:right-[5%]',
    size: 22,
    color: '#E8A2B8',
    glow: 'rgba(232, 162, 184, 0.55)',
    duration: 11,
    delay: 0.7,
  },
  {
    id: 'fg-petal-bl',
    kind: 'petal',
    positionClass: 'hidden sm:block bottom-[22%] left-[3.5%]',
    size: 24,
    color: '#E8C98B',
    glow: 'rgba(232, 201, 139, 0.55)',
    duration: 12.2,
    delay: 1.1,
  },
  {
    id: 'fg-heart-br',
    kind: 'heart',
    positionClass: 'hidden sm:block bottom-[28%] right-[4%]',
    size: 18,
    color: '#E8A2B8',
    glow: 'rgba(232, 162, 184, 0.6)',
    duration: 10.4,
    delay: 0.4,
  },
];

export const Immersive3DUniverse: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [tabVisible, setTabVisible] = useState(true);
  const fgRef = useRef<HTMLDivElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // Subtle GPU-composited mouse parallax on desktop (zero React re-renders)
  useEffect(() => {
    if (reducedMotion || !tabVisible) return;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    if (isCoarse) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const onMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (fgRef.current) {
          fgRef.current.style.transform = `translate3d(${(-targetX * 12).toFixed(1)}px, ${(-targetY * 10).toFixed(1)}px, 0)`;
        }
        if (bgRef.current) {
          bgRef.current.style.transform = `translate3d(${(targetX * 6).toFixed(1)}px, ${(targetY * 5).toFixed(1)}px, 0)`;
        }
      });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, tabVisible]);

  if (!tabVisible) return null;

  return (
    <>
      {/* Background Depth Layer: Soft Royal Gold & Platinum Ambient Lighting */}
      <div
        ref={bgRef}
        className="fixed inset-0 pointer-events-none z-[3] transition-transform duration-300 ease-out"
        aria-hidden="true"
      >
        <div
          className="absolute -top-24 -left-24 w-[320px] h-[320px] rounded-full opacity-25 blur-[90px]"
          style={{ background: 'radial-gradient(circle, rgba(212,175,112,0.5) 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-24 -right-24 w-[340px] h-[340px] rounded-full opacity-20 blur-[95px]"
          style={{ background: 'radial-gradient(circle, rgba(200,205,213,0.45) 0%, transparent 70%)' }}
        />
      </div>

      {/* Midground Depth Layer: 3D Rose Petals, Sparkles & Gold/Silver Butterflies */}
      <MetallicConfetti zIndexClass="z-[11]" />
      <LuxuryButterflies zIndexClass="z-[12]" />

      {/* Foreground Depth Layer: Larger Soft-Floating Hearts & 3D Rose Petals */}
      {!reducedMotion && (
        <div
          ref={fgRef}
          className="fixed inset-0 pointer-events-none z-[14] overflow-hidden transition-transform duration-200 ease-out"
          style={{ perspective: 1000 }}
          aria-hidden="true"
        >
          {FOREGROUND_OBJECTS.map((item) => (
            <motion.div
              key={item.id}
              className={`absolute ${item.positionClass}`}
              animate={{
                y: [0, -14, 0, 10, 0],
                rotateX: [0, 14, 0, -12, 0],
                rotateY: [0, 18, 0, -16, 0],
                scale: [1, 1.07, 0.98, 1.04, 1],
              }}
              transition={{
                duration: item.duration,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: item.delay,
              }}
              style={{
                filter: `drop-shadow(0 0 10px ${item.glow})`,
              }}
            >
              {item.kind === 'heart' ? (
                <svg width={item.size} height={item.size} viewBox="0 0 24 24">
                  <path
                    d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                    fill={item.color}
                    fillOpacity="0.82"
                    stroke="#F8F6F0"
                    strokeWidth="0.7"
                  />
                </svg>
              ) : (
                <svg width={item.size} height={item.size} viewBox="0 0 24 24">
                  <path
                    d="M12 2 C18 5, 21 12, 16 19 C13 22, 7 20, 5 14 C3 8, 7 3, 12 2 Z"
                    fill={item.color}
                    fillOpacity="0.76"
                    stroke="#F8F6F0"
                    strokeWidth="0.6"
                  />
                </svg>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </>
  );
};
