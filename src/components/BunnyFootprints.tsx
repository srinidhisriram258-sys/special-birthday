import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface BunnyFootprintsProps {
  triggerKey: number;
}

const PAW_STEPS = [
  { id: 1, x: '16%', y: '80%', rotate: -18, delay: 0.05 },
  { id: 2, x: '24%', y: '72%', rotate: -10, delay: 0.2 },
  { id: 3, x: '34%', y: '66%', rotate: -14, delay: 0.35 },
  { id: 4, x: '76%', y: '24%', rotate: 16, delay: 0.15 },
  { id: 5, x: '84%', y: '18%', rotate: 24, delay: 0.3 },
];

export const BunnyFootprints: React.FC<BunnyFootprintsProps> = ({ triggerKey }) => {
  const [visible, setVisible] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
  }, []);

  useEffect(() => {
    // Show subtle footprints only on selected bunny-themed transitions (Welcome, Garden, Gift)
    if (reducedMotion || ![2, 3, 6].includes(triggerKey)) {
      setVisible(false);
      return;
    }

    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 1800);
    return () => clearTimeout(timer);
  }, [triggerKey, reducedMotion]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[15] overflow-hidden" aria-hidden="true">
      {PAW_STEPS.map((step) => (
        <motion.div
          key={`${triggerKey}-${step.id}`}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: [0, 0.55, 0], scale: [0.6, 1, 0.9] }}
          transition={{ duration: 1.3, delay: step.delay, ease: 'easeOut' }}
          className="absolute"
          style={{ left: step.x, top: step.y, transform: `rotate(${step.rotate}deg)` }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="rgba(255, 245, 250, 0.85)"
            style={{ filter: 'drop-shadow(0 0 8px rgba(255, 42, 141, 0.45))' }}
          >
            {/* Main pad */}
            <ellipse cx="12" cy="15.5" rx="4.2" ry="3.5" />
            {/* Toe beans */}
            <circle cx="7.2" cy="10.5" r="1.7" />
            <circle cx="10.4" cy="8.2" r="1.7" />
            <circle cx="13.8" cy="8.2" r="1.7" />
            <circle cx="16.8" cy="10.5" r="1.7" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};
