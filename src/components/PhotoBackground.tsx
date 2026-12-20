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

      {/* Light Translucent Royal Black Gradient Overlay (keeps face clear) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(7, 7, 7, 0.22) 0%, rgba(16, 16, 20, 0.28) 42%, rgba(7, 7, 7, 0.44) 74%, rgba(7, 7, 7, 0.64) 100%)',
        }}
      />

      {/* Soft Cinematic Champagne Gold & Platinum Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 47% 25%, rgba(212, 175, 112, 0.08) 0%, rgba(200, 205, 213, 0.04) 45%, rgba(7, 7, 7, 0.45) 100%)',
        }}
      />
    </motion.div>
  );
};
