import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';

export const HologramMemoryProjector3D: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const photos = birthdayConfig.gallery.photos;
  const current = photos[idx] ?? photos[0];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full btn-platinum-silver text-[11px] font-semibold tracking-wider cursor-pointer touch-manipulation"
      >
        <Sparkles className="w-3.5 h-3.5 text-[#E8C98B]" />
        <span>Hologram Projector ✦</span>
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
                className="fixed inset-0 z-[200] bg-[#070707]/94 backdrop-blur-xl flex items-center justify-center p-4"
              >
                <motion.div
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.92, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-lg w-full p-5 sm:p-6 rounded-3xl glass-panel-glow border border-[#D4AF70]/55 text-center overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="absolute top-4 right-4 p-1.5 rounded-full bg-[#101014] border border-[#C8CDD5]/35 text-[#F8F6F0] cursor-pointer z-20"
                    aria-label="Close hologram projector"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8C98B] uppercase mb-3">
                    ✦ Hologram Memory Projector ({idx + 1}/{photos.length}) ✦
                  </p>

                  {/* Gold & Silver Holographic Projection Cone */}
                  <div className="relative flex flex-col items-center justify-center py-2">
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, y: 14, scale: 0.92 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.4 }}
                      className="relative z-10 p-2 rounded-2xl border border-[#E8C98B]/60 bg-[#070707]/60 shadow-[0_0_40px_rgba(212,175,112,0.35)]"
                    >
                      <img
                        src={current.url}
                        alt={current.caption}
                        className="max-h-[48vh] w-auto max-w-full rounded-xl object-contain"
                      />
                    </motion.div>

                    {/* Base Light Beam */}
                    <div
                      className="w-48 h-10 -mt-2 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(212,175,112,0.35) 0%, rgba(200,205,213,0.12) 60%, transparent 100%)',
                        clipPath: 'polygon(15% 0%, 85% 0%, 100% 100%, 0% 100%)',
                      }}
                    />
                    <div className="w-32 h-3 rounded-full bg-gradient-to-r from-[#A67F3C] via-[#E8C98B] to-[#C8CDD5] shadow-[0_0_24px_rgba(212,175,112,0.8)]" />
                  </div>

                  <p className="font-handwriting text-2xl text-[#E8C98B] mt-2 mb-4">
                    {current.caption}
                  </p>

                  <div className="flex items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => setIdx((i) => (i - 1 + photos.length) % photos.length)}
                      className="w-10 h-10 rounded-full btn-platinum-silver flex items-center justify-center cursor-pointer"
                      aria-label="Previous projection"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIdx((i) => (i + 1) % photos.length)}
                      className="w-10 h-10 rounded-full btn-platinum-silver flex items-center justify-center cursor-pointer"
                      aria-label="Next projection"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};
