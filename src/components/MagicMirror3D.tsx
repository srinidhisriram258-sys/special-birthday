import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';

export const MagicMirror3D: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full btn-platinum-silver text-xs font-semibold tracking-wider cursor-pointer touch-manipulation"
      >
        <Sparkles className="w-3.5 h-3.5 text-[#E8C98B]" />
        <span>Magic Mirror 🪞</span>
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
                    aria-label="Close magic mirror"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8C98B] uppercase mb-4">
                    ✦ Royal Magic Mirror ✦
                  </p>

                  {/* 3D Gold & Silver Oval Reflective Glass Mirror */}
                  <div
                    onClick={() => setRevealed(true)}
                    className="relative mx-auto w-48 h-64 rounded-[50%] p-2 bg-gradient-to-br from-[#F3DCAA] via-[#D4AF70] to-[#C8CDD5] shadow-[0_0_40px_rgba(212,175,112,0.45)] cursor-pointer mb-4 flex items-center justify-center"
                  >
                    <div className="relative w-full h-full rounded-[50%] bg-gradient-to-br from-[#1C202B] via-[#0A0B0F] to-[#14171F] border border-[#F8F6F0]/40 flex items-center justify-center p-5 overflow-hidden">
                      {/* Reflective Diagonal Sheen */}
                      <div className="absolute -inset-6 bg-gradient-to-tr from-transparent via-white/10 to-transparent rotate-12 pointer-events-none" />
                      {revealed ? (
                        <motion.p
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="font-handwriting text-xl sm:text-2xl text-[#F8F6F0] leading-snug drop-shadow-[0_0_12px_rgba(212,175,112,0.65)]"
                        >
                          Hassini, un sirippu dhaan indha world-la romba azhagana vishayam! ❤️
                        </motion.p>
                      ) : (
                        <span className="text-xs font-semibold tracking-wider text-[#E8C98B] uppercase">
                          Tap Mirror ✨
                        </span>
                      )}
                    </div>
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
