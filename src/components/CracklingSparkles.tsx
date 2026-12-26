import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface Burst {
  id: number;
  x: number;
  y: number;
}

const SPARK_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];
const SPARK_COLORS = ['#E8C98B', '#C8CDD5', '#E8A2B8', '#D4AF70', '#F8F6F0', '#A855F7', '#60A5FA', '#E8C98B'];

export const CracklingSparkles: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [bursts, setBursts] = useState<Burst[]>([]);

  useEffect(() => {
    if (reducedMotion) return;

    let lastTime = 0;
    const onPointerDown = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastTime < 90) return; // debounce rapid taps
      lastTime = now;

      const burst: Burst = {
        id: now + Math.random(),
        x: e.clientX,
        y: e.clientY,
      };
      setBursts((prev) => [...prev.slice(-4), burst]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== burst.id));
      }, 650);
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[180] overflow-hidden" aria-hidden="true">
      <AnimatePresence>
        {bursts.map((b) => (
          <div
            key={b.id}
            style={{ left: b.x, top: b.y }}
            className="fixed -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          >
            {/* Glowing Ripple */}
            <motion.span
              initial={{ scale: 0.2, opacity: 0.85 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="block w-8 h-8 -ml-4 -mt-4 rounded-full border border-[#E8C98B]/80 shadow-[0_0_12px_rgba(212,175,112,0.65)]"
            />
            {/* Crackling Golden/Platinum/Rose Sparks */}
            {SPARK_ANGLES.map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              const dist = 22 + (idx % 2) * 10;
              return (
                <motion.span
                  key={deg}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  animate={{
                    x: Math.cos(rad) * dist,
                    y: Math.sin(rad) * dist,
                    opacity: 0,
                    scale: 0.3,
                  }}
                  transition={{ duration: 0.52, ease: 'easeOut' }}
                  style={{
                    backgroundColor: SPARK_COLORS[idx],
                    boxShadow: `0 0 6px ${SPARK_COLORS[idx]}`,
                  }}
                  className="absolute left-0 top-0 w-1.5 h-1.5 rounded-full"
                />
              );
            })}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
};
