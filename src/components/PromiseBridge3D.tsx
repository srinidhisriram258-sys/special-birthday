import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X } from 'lucide-react';

const LETTER_PROMISES = [
  {
    step: 'Step 1',
    text: 'Naan evlo kashtapattalum unna happy-ah vechu paathukkanum-ngradhu dhaan en aasai. ❤️',
  },
  {
    step: 'Step 2',
    text: 'Unna oru Rani maadhiri paathuppen. Yaarukkagavum unna vittu kudukka maatten. 👑',
  },
  {
    step: 'Step 3',
    text: 'Unakku appuram innoru love en life-la kandippa illa. Un koodave irukkanum-ngradhu dhaan en aasai. 💍',
  },
];

export const PromiseBridge3D: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full btn-platinum-silver text-xs font-semibold tracking-wider cursor-pointer touch-manipulation"
      >
        <Heart className="w-3.5 h-3.5 text-[#E8C98B] fill-[#D4AF70]" />
        <span>Promise Bridge 🌉</span>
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
                    aria-label="Close promise bridge"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8C98B] uppercase mb-4">
                    ✦ Promise Bridge ✦
                  </p>

                  {/* 3 Glowing 3D Bridge Steps */}
                  <div className="flex items-center justify-center gap-3 mb-5">
                    {LETTER_PROMISES.map((p, idx) => (
                      <button
                        key={p.step}
                        type="button"
                        onClick={() => setStepIdx(idx)}
                        className={`px-4 py-2.5 rounded-2xl border text-xs font-bold transition-all cursor-pointer ${
                          idx === stepIdx
                            ? 'btn-neon-pink scale-105 shadow-[0_0_22px_rgba(212,175,112,0.55)]'
                            : 'bg-[#101014] border-[#D4AF70]/40 text-[#C8CDD5] hover:border-[#E8C98B]'
                        }`}
                      >
                        {p.step}
                      </button>
                    ))}
                  </div>

                  <motion.div
                    key={stepIdx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-2xl bg-[#070707]/80 border border-[#D4AF70]/45"
                  >
                    <p className="font-handwriting text-xl text-[#F8F6F0] leading-relaxed">
                      {LETTER_PROMISES[stepIdx].text}
                    </p>
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};
