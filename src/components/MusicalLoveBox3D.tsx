import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Music, Heart, X } from 'lucide-react';

export const MusicalLoveBox3D: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [lidOpen, setLidOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full btn-platinum-silver text-xs font-semibold tracking-wider cursor-pointer touch-manipulation"
      >
        <Music className="w-3.5 h-3.5 text-[#E8C98B]" />
        <span>Music Box 🎶</span>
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
                  className="relative max-w-md w-full p-6 rounded-3xl glass-panel-glow border border-[#D4AF70]/55 text-center"
                >
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="absolute top-4 right-4 p-1.5 rounded-full bg-[#101014] border border-[#C8CDD5]/35 text-[#F8F6F0] cursor-pointer"
                    aria-label="Close musical love box"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8C98B] uppercase mb-5">
                    ✦ Musical Love Box ✦
                  </p>

                  {/* 3D Metallic Gold Music Box */}
                  <div
                    onClick={() => setLidOpen((v) => !v)}
                    className="relative mx-auto w-44 h-40 flex flex-col items-center justify-end cursor-pointer mb-4 select-none"
                    style={{ perspective: 900 }}
                  >
                    {/* Floating Notes when Open */}
                    {lidOpen && !reducedMotion && (
                      <div className="absolute -top-4 inset-x-0 flex justify-center gap-4 pointer-events-none">
                        <motion.span
                          animate={{ y: [10, -22], opacity: [0, 1, 0] }}
                          transition={{ duration: 1.8, repeat: Infinity }}
                          className="text-lg text-[#E8C98B]"
                        >
                          ♪
                        </motion.span>
                        <motion.span
                          animate={{ y: [14, -26], opacity: [0, 1, 0] }}
                          transition={{ duration: 2.1, repeat: Infinity, delay: 0.5 }}
                          className="text-lg text-[#C8CDD5]"
                        >
                          ♫
                        </motion.span>
                      </div>
                    )}

                    {/* Rotating Heart Mechanism */}
                    {lidOpen && (
                      <motion.div
                        animate={reducedMotion ? undefined : { rotateY: 360 }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                        className="mb-1"
                      >
                        <Heart className="w-9 h-9 text-[#E8C98B] fill-[#D4AF70] drop-shadow-[0_0_16px_rgba(212,175,112,0.9)]" />
                      </motion.div>
                    )}

                    {/* Opening Lid */}
                    <motion.div
                      animate={{ rotateX: lidOpen ? -115 : 0 }}
                      transition={{ duration: 0.6 }}
                      style={{ transformOrigin: 'bottom center' }}
                      className="w-40 h-7 rounded-t-xl bg-gradient-to-r from-[#A67F3C] via-[#E8C98B] to-[#D4AF70] border border-[#F8F6F0]/60 shadow-lg"
                    />

                    {/* Box Base */}
                    <div className="w-40 h-16 rounded-b-2xl bg-gradient-to-br from-[#1A1610] to-[#070707] border-2 border-[#D4AF70]/75 shadow-[0_0_30px_rgba(212,175,112,0.35)] flex items-center justify-center">
                      <span className="font-handwriting text-base text-[#E8C98B]">
                        Neeyum Naanum ❤️
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setLidOpen((v) => !v)}
                    className="px-6 py-2 rounded-full btn-neon-pink text-xs font-bold tracking-wider uppercase cursor-pointer"
                  >
                    {lidOpen ? 'Close Lid ✨' : 'Open Music Box 🎶'}
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};
