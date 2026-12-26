import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';

const STAR_WISHES = [
  { id: 1, x: 50, y: 22, wish: 'Eppovume happy-ah iru, Hassini! ❤️', color: '#E8C98B' },
  { id: 2, x: 26, y: 38, wish: 'Un dreams ellame nijamaaganum! ✨', color: '#C8CDD5' },
  { id: 3, x: 74, y: 38, wish: 'Un life full-ah happiness irukkanum! 🥹', color: '#A855F7' },
  { id: 4, x: 50, y: 66, wish: 'Un sirippu eppovume ippadiye irukkanum di! ❤️', color: '#E8A2B8' },
];

export const StarWishes3D: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<number>(1);

  const activeStar = STAR_WISHES.find((s) => s.id === activeId) ?? STAR_WISHES[0];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full btn-platinum-silver text-xs font-semibold tracking-wider cursor-pointer touch-manipulation"
      >
        <Sparkles className="w-3.5 h-3.5 text-[#E8C98B]" />
        <span>Star Wishes 🌠</span>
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
                    aria-label="Close star wishes"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8C98B] uppercase mb-3">
                    ✦ Star Wishes Map ✦
                  </p>

                  <div className="relative w-full h-56 rounded-2xl bg-gradient-to-b from-[#070707] via-[#120F1F] to-[#070707] border border-[#D4AF70]/35 mb-4 overflow-hidden">
                    {STAR_WISHES.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setActiveId(st.id)}
                        style={{
                          left: `${st.x}%`,
                          top: `${st.y}%`,
                          color: st.color,
                          textShadow: `0 0 14px ${st.color}`,
                        }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 text-2xl transition-transform cursor-pointer ${
                          activeId === st.id ? 'scale-125' : 'hover:scale-110 opacity-80'
                        }`}
                        aria-label={`Reveal star wish ${st.id}`}
                      >
                        ✦
                      </button>
                    ))}
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#070707]/80 border border-[#D4AF70]/45">
                    <p className="font-handwriting text-xl text-[#F8F6F0] leading-snug">
                      {activeStar.wish}
                    </p>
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
