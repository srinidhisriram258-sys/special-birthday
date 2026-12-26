import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Hourglass, X } from 'lucide-react';

const MOMENTS = [
  {
    title: 'August 4, 2024',
    text: 'August 4, 2024 – Namma story start aana special day ❤️',
  },
  {
    title: 'First Meet',
    text: 'Namma first meet tuition-la dhaan nadandhuchu ✨',
  },
  {
    title: 'Love Confession',
    text: 'Unkitta love sonnadhu kooda tuition-la dhaan 💖',
  },
  {
    title: 'Every Situation',
    text: 'Namma happy moments-um, difficult situations-layum serndhu irukkom 💛',
  },
];

export const TimeMachine3D: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full btn-platinum-silver text-xs font-semibold tracking-wider cursor-pointer touch-manipulation"
      >
        <Hourglass className="w-3.5 h-3.5 text-[#E8C98B]" />
        <span>Time Machine ⏳</span>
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
                    aria-label="Close time machine"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8C98B] uppercase mb-3">
                    ✦ Our Time Machine ✦
                  </p>

                  {/* 3D Golden Hourglass */}
                  <motion.div
                    key={step}
                    animate={reducedMotion ? undefined : { rotate: [0, 180, 180] }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    onClick={() => setStep((s) => (s + 1) % MOMENTS.length)}
                    className="mx-auto w-24 h-28 flex items-center justify-center cursor-pointer mb-4"
                  >
                    <svg width="72" height="92" viewBox="0 0 80 100">
                      <rect x="14" y="6" width="52" height="6" rx="3" fill="#E8C98B" />
                      <rect x="14" y="88" width="52" height="6" rx="3" fill="#E8C98B" />
                      <path
                        d="M20 12 L60 12 L43 48 L60 88 L20 88 L37 48 Z"
                        fill="rgba(200,205,213,0.12)"
                        stroke="#D4AF70"
                        strokeWidth="2"
                      />
                      <path d="M26 78 L54 78 L42 64 L38 64 Z" fill="#E8C98B" opacity="0.85" />
                      <line x1="40" y1="48" x2="40" y2="76" stroke="#F3DCAA" strokeWidth="1.5" />
                    </svg>
                  </motion.div>

                  <div className="p-4 rounded-2xl bg-[#070707]/80 border border-[#D4AF70]/45 mb-4">
                    <p className="text-[11px] font-bold tracking-widest text-[#E8C98B] uppercase mb-1">
                      {MOMENTS[step].title} ({step + 1}/{MOMENTS.length})
                    </p>
                    <p className="font-handwriting text-xl text-[#F8F6F0] leading-snug">
                      {MOMENTS[step].text}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep((s) => (s + 1) % MOMENTS.length)}
                    className="px-6 py-2 rounded-full btn-neon-pink text-xs font-bold tracking-wider uppercase cursor-pointer"
                  >
                    Next Memory ⏳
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
