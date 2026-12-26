import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import { LuxuryButterflies } from './LuxuryButterflies';
import { MetallicConfetti } from './MetallicConfetti';

interface EntrancePortal3DProps {
  onEnterWorld: () => void;
}

export const EntrancePortal3D: React.FC<EntrancePortal3DProps> = ({ onEnterWorld }) => {
  const reducedMotion = useReducedMotion();
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    window.setTimeout(() => {
      onEnterWorld();
    }, reducedMotion ? 150 : 650);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, scale: isOpening ? 1.12 : 1 }}
      exit={{ opacity: 0, scale: 1.18 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[94] bg-[#070707] flex flex-col items-center justify-center px-5 text-center overflow-hidden"
      style={{ perspective: 1200 }}
    >
      {/* Volumetric Light Beams */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'conic-gradient(from 180deg at 50% 48%, rgba(212,175,112,0.14) 0deg, transparent 48deg, rgba(200,205,213,0.1) 120deg, transparent 180deg, rgba(212,175,112,0.14) 240deg, transparent 360deg)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(232,201,139,0.22) 0%, rgba(7,7,7,0.88) 65%)',
        }}
      />

      {/* Midground Petals, Sparkles & Butterflies */}
      <MetallicConfetti zIndexClass="z-[4]" />
      <LuxuryButterflies zIndexClass="z-[5]" />

      {/* Rotating 3D Golden & Platinum Rings */}
      <div className="relative flex flex-col items-center justify-center z-10 max-w-md w-full">
        <div
          className="relative w-52 h-52 sm:w-64 sm:h-64 flex items-center justify-center mb-6"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Outer Rotating Champagne-Gold 3D Ring */}
          <motion.div
            animate={
              reducedMotion
                ? undefined
                : { rotateZ: 360, rotateX: [58, 64, 58], scale: isOpening ? 1.55 : 1 }
            }
            transition={{
              rotateZ: { duration: 14, repeat: Infinity, ease: 'linear' },
              rotateX: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
              scale: { duration: 0.6 },
            }}
            className="absolute inset-0 rounded-full border-2 border-[#D4AF70]/80 shadow-[0_0_32px_rgba(212,175,112,0.55),inset_0_0_20px_rgba(232,201,139,0.3)]"
          />

          {/* Second Counter-Rotating Metallic Gold Ring */}
          <motion.div
            animate={
              reducedMotion
                ? undefined
                : { rotateZ: -360, rotateY: [48, 56, 48], scale: isOpening ? 1.45 : 1 }
            }
            transition={{
              rotateZ: { duration: 11, repeat: Infinity, ease: 'linear' },
              rotateY: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
              scale: { duration: 0.6 },
            }}
            className="absolute inset-4 rounded-full border-[1.5px] border-dashed border-[#E8C98B]/85 shadow-[0_0_24px_rgba(232,201,139,0.45)]"
          />

          {/* Platinum-Silver Inner Ring */}
          <motion.div
            animate={
              reducedMotion
                ? undefined
                : { rotateZ: 360, scale: isOpening ? 1.35 : [0.98, 1.03, 0.98] }
            }
            transition={{
              rotateZ: { duration: 9, repeat: Infinity, ease: 'linear' },
              scale: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="absolute inset-9 rounded-full border border-[#C8CDD5]/80 shadow-[0_0_22px_rgba(200,205,213,0.45)]"
          />

          {/* Glowing Heart-Shaped Centre */}
          <motion.div
            animate={
              reducedMotion
                ? undefined
                : { scale: isOpening ? 1.4 : [1, 1.1, 1], opacity: isOpening ? 0.2 : 1 }
            }
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-20 h-20 rounded-full bg-[#101014]/85 border border-[#D4AF70]/60 shadow-[0_0_45px_rgba(212,175,112,0.65)] flex items-center justify-center"
          >
            <Heart className="w-10 h-10 text-[#E8C98B] fill-[#D4AF70] drop-shadow-[0_0_16px_rgba(232,201,139,0.9)]" />
          </motion.div>
        </div>

        {/* Tanglish Portal Invitation */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="glass-panel-glow px-6 py-6 sm:px-8 sm:py-7 rounded-3xl border border-[#D4AF70]/50 flex flex-col items-center"
        >
          <div className="mb-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#101014]/85 border border-[#C8CDD5]/40 text-[10px] font-semibold tracking-[0.2em] text-[#C8CDD5] uppercase">
            <Sparkles className="w-3 h-3 text-[#E8C98B]" />
            <span>3D Love Portal</span>
          </div>

          <h2 className="font-handwriting text-2xl sm:text-4xl text-[#F8F6F0] leading-snug mb-5 drop-shadow-[0_0_16px_rgba(212,175,112,0.5)]">
            Hassini, unakkaga oru magical world ready-ah irukku! ❤️
          </h2>

          <button
            type="button"
            onClick={handleOpen}
            className="px-7 py-3 rounded-full btn-neon-pink text-xs sm:text-sm font-bold tracking-[0.16em] uppercase cursor-pointer touch-manipulation"
          >
            Enter Our World ✨
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};
