import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Globe, X } from 'lucide-react';

const PLANET_NOTES = [
  'Indha planet muzhukka unakkana anbu mattum dhaan, Hassini! ❤️',
  'Namma story August 4, 2024-la start aana azhagana ulagam ✨',
  'Un sirippu dhaan indha galaxy-oda bright star 💛',
];

export const LovePlanet3D: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [noteIdx, setNoteIdx] = useState(0);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full btn-platinum-silver text-xs font-semibold tracking-wider cursor-pointer touch-manipulation"
      >
        <Globe className="w-3.5 h-3.5 text-[#E8C98B]" />
        <span>Love Planet 🪐</span>
      </button>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(false)}
                className="fixed inset-0 z-[200] bg-[#070707]/92 backdrop-blur-xl flex items-center justify-center p-4"
              >
                <motion.div
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.92, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-md w-full p-6 rounded-3xl glass-panel-glow border border-[#D4AF70]/55 text-center overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="absolute top-4 right-4 p-1.5 rounded-full bg-[#101014] border border-[#C8CDD5]/35 text-[#F8F6F0] cursor-pointer"
                    aria-label="Close love planet"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8C98B] uppercase mb-4">
                    ✦ 3D Love Planet ✦
                  </p>

                  {/* Floating Interactive 3D Planet with Golden Rings & Orbiting Moon */}
                  <div
                    onClick={() => setNoteIdx((i) => (i + 1) % PLANET_NOTES.length)}
                    className="relative mx-auto w-48 h-48 flex items-center justify-center cursor-pointer mb-5 select-none"
                    style={{ perspective: 900 }}
                  >
                    {/* Golden Planetary Ring */}
                    <motion.div
                      animate={reducedMotion ? undefined : { rotateZ: 360 }}
                      transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                      className="absolute w-48 h-16 rounded-full border-2 border-[#E8C98B]/80 shadow-[0_0_24px_rgba(212,175,112,0.5)]"
                      style={{ transform: 'rotateX(70deg) rotateY(-14deg)' }}
                    />

                    {/* Orbiting Platinum Moon */}
                    {!reducedMotion && (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-0 pointer-events-none"
                      >
                        <span className="absolute top-2 left-1/2 w-4 h-4 rounded-full bg-[#C8CDD5] shadow-[0_0_12px_rgba(200,205,213,0.9)]" />
                      </motion.div>
                    )}

                    {/* Planet Sphere with Heart Continent */}
                    <motion.div
                      whileTap={{ scale: 0.94 }}
                      className="relative w-28 h-28 rounded-full bg-gradient-to-br from-[#231B12] via-[#101014] to-[#070707] border border-[#D4AF70]/75 shadow-[0_0_45px_rgba(212,175,112,0.45),inset_-10px_-10px_24px_rgba(0,0,0,0.85),inset_6px_6px_16px_rgba(232,201,139,0.28)] flex items-center justify-center"
                    >
                      <span className="text-3xl drop-shadow-[0_0_12px_rgba(232,162,184,0.85)]">💛</span>
                    </motion.div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#070707]/80 border border-[#D4AF70]/45 mb-3">
                    <p className="font-handwriting text-xl text-[#F8F6F0] leading-snug">
                      {PLANET_NOTES[noteIdx]}
                    </p>
                  </div>
                  <p className="text-[11px] text-[#C8CDD5]">Tap planet to rotate messages ✨</p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};
