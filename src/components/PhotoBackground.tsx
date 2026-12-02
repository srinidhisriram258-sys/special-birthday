import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const PhotoBackground: React.FC = () => {
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reducedMotion ? 0.2 : 1.2, ease: 'easeOut' }}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Natural Personalized Portrait Photo Layer (face focal point ~47% X, 22% Y) */}
      <div
        className="absolute inset-0 bg-no-repeat bg-cover bg-[position:47%_18%] sm:bg-[position:47%_22%]"
        style={{
          backgroundImage: `url('${import.meta.env.BASE_URL}assets/dhanushri-background.webp')`,
        }}
      />

      {/* Light Translucent Midnight Navy & Plum Burgundy Gradient Overlay (keeps face clear) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(8, 14, 34, 0.22) 0%, rgba(16, 28, 60, 0.26) 40%, rgba(81, 35, 63, 0.34) 72%, rgba(8, 14, 34, 0.58) 100%)',
        }}
      />

      {/* Soft Cinematic Champagne Rose-Gold Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 47% 25%, rgba(216, 177, 140, 0.08) 0%, rgba(232, 62, 145, 0.04) 45%, rgba(8, 14, 34, 0.42) 100%)',
        }}
      />
    </motion.div>
  );
};
