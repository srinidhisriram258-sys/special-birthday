import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Lock, Sparkles, X } from 'lucide-react';

export const TimeCapsule3D: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [modalOpen, setModalOpen] = useState(false);
  const [capsuleOpened, setCapsuleOpened] = useState(false);

  const handleClose = () => {
    setModalOpen(false);
    setCapsuleOpened(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setModalOpen(true)}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full btn-platinum-silver text-xs font-semibold tracking-wider cursor-pointer touch-manipulation"
      >
        <Lock className="w-3.5 h-3.5 text-[#E8C98B]" />
        <span>Open when you miss me ❤️</span>
      </button>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {modalOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={handleClose}
                className="fixed inset-0 z-[200] bg-[#070707]/90 backdrop-blur-xl flex items-center justify-center p-4"
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-md w-full p-6 rounded-3xl glass-panel-glow border border-[#D4AF70]/55 text-center"
                >
                  <button
                    type="button"
                    onClick={handleClose}
                    className="absolute top-4 right-4 p-1.5 rounded-full bg-[#101014] border border-[#C8CDD5]/35 text-[#F8F6F0] cursor-pointer"
                    aria-label="Close time capsule"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8C98B] uppercase mb-4">
                    ✦ Golden Time Capsule ✦
                  </p>

                  {/* 3D Cylindrical Glass & Gold Capsule */}
                  <div
                    onClick={() => setCapsuleOpened(true)}
                    className="relative mx-auto w-32 h-44 flex items-center justify-center cursor-pointer mb-5"
                    style={{ perspective: 800 }}
                  >
                    {/* Rotating Golden Rings */}
                    {!reducedMotion && (
                      <motion.div
                        animate={{ rotateZ: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-0 rounded-full border border-dashed border-[#D4AF70]/60"
                      />
                    )}

                    {/* Top Cap (Lifts on open) */}
                    <motion.div
                      animate={{ y: capsuleOpened ? -26 : 0, rotate: capsuleOpened ? -12 : 0 }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute top-4 w-20 h-7 rounded-t-full bg-gradient-to-r from-[#A67F3C] via-[#F3DCAA] to-[#D4AF70] border border-[#F8F6F0]/60 shadow-[0_0_20px_rgba(212,175,112,0.5)] z-20"
                    />

                    {/* Glass Cylinder Body */}
                    <div className="relative w-20 h-28 mt-5 rounded-b-3xl bg-gradient-to-b from-white/15 via-[#101014]/70 to-[#D4AF70]/25 border-2 border-[#D4AF70]/65 shadow-[0_0_30px_rgba(212,175,112,0.35),inset_0_0_16px_rgba(248,246,240,0.2)] flex flex-col items-center justify-center overflow-hidden">
                      <Sparkles className="w-5 h-5 text-[#E8C98B] animate-pulse" />
                      {!capsuleOpened && (
                        <span className="mt-1 text-[10px] font-bold text-[#F8F6F0]">💛🔒</span>
                      )}
                    </div>
                  </div>

                  {!capsuleOpened ? (
                    <button
                      type="button"
                      onClick={() => setCapsuleOpened(true)}
                      className="px-6 py-2.5 rounded-full btn-neon-pink text-xs font-bold tracking-wider uppercase cursor-pointer"
                    >
                      Open Capsule ✨
                    </button>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-2xl bg-[#070707]/80 border border-[#D4AF70]/45 space-y-3"
                    >
                      <p className="font-handwriting text-xl text-[#F8F6F0] leading-relaxed">
                        Hassini, naan pakkathula illaadha nerathulayum unakku naan eppovume support-ah iruppen. Namma memories-ah eppovum marakkaadha di. ❤️
                      </p>
                      <button
                        type="button"
                        onClick={handleClose}
                        className="px-5 py-1.5 rounded-full btn-platinum-silver text-[11px] font-semibold uppercase tracking-wider cursor-pointer"
                      >
                        Close
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};
