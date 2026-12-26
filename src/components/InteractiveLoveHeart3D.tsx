import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';

interface HeartSection {
  id: string;
  label: string;
  message: string;
}

const HEART_SECTIONS: HeartSection[] = [
  {
    id: 'smile',
    label: 'Un Sirippu ❤️',
    message:
      'Evlo kastamaana situation-ah irundhaalum un sirippa paatha odaney en manase romba happy aagidum, Hassini. ❤️',
  },
  {
    id: 'memories',
    label: 'Namma Memories 🥹',
    message:
      'August 4, 2024-la start aana namma journey-la tuition meet-um, namma sandaigalum, namma sirippum ellame en manasukku romba special. 🥹',
  },
  {
    id: 'promise',
    label: 'En Promise 💍',
    message:
      'Unna eppovume happy-ah paathuppen, yaarukkagavum unna vittu kudukka maatten. Un koodave iruppen, my Hassini. 💍❤️',
  },
];

export const InteractiveLoveHeart3D: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('smile');

  const activeSection = HEART_SECTIONS.find((s) => s.id === activeTab) ?? HEART_SECTIONS[0];

  return (
    <div className="relative flex flex-col items-center my-2">
      <motion.button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        animate={
          reducedMotion
            ? undefined
            : {
                y: [0, -5, 0],
                rotateY: expanded ? 0 : [-10, 10, -10],
              }
        }
        transition={{
          y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
          rotateY: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
        }}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.94 }}
        className="relative inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#101014]/85 border border-[#D4AF70]/55 shadow-[0_0_24px_rgba(212,175,112,0.35),inset_0_1px_1px_rgba(248,246,240,0.28)] cursor-pointer touch-manipulation"
        aria-expanded={expanded}
        aria-label="Interactive 3D Love Heart"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" className="shrink-0">
          <defs>
            <radialGradient id="goldHeart3d" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#F8F6F0" />
              <stop offset="45%" stopColor="#E8C98B" />
              <stop offset="85%" stopColor="#D4AF70" />
              <stop offset="100%" stopColor="#8C682B" />
            </radialGradient>
          </defs>
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            fill="url(#goldHeart3d)"
            stroke="#C8CDD5"
            strokeWidth="0.7"
          />
        </svg>
        <span className="text-xs font-semibold tracking-wider text-[#E8C98B]">
          {expanded ? 'Hide 3D Heart ✨' : 'Tap 3D Love Heart 💛'}
        </span>
        <Sparkles className="w-3.5 h-3.5 text-[#C8CDD5]" />
      </motion.button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 8 }}
            transition={{ duration: 0.35 }}
            className="mt-3 w-full max-w-md p-4 rounded-2xl glass-panel border border-[#D4AF70]/50 shadow-[0_18px_45px_rgba(0,0,0,0.7)] text-center"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-semibold tracking-[0.2em] text-[#C8CDD5] uppercase">
                ✦ For My Hassini ✦
              </span>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="p-1 text-[#C8CDD5] hover:text-white cursor-pointer"
                aria-label="Close heart message"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-1.5 mb-3">
              {HEART_SECTIONS.map((sec) => {
                const isActive = sec.id === activeTab;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setActiveTab(sec.id)}
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'btn-neon-pink shadow-md'
                        : 'bg-[#070707]/75 border border-[#C8CDD5]/35 text-[#F8F6F0] hover:border-[#D4AF70]'
                    }`}
                  >
                    {sec.label}
                  </button>
                );
              })}
            </div>

            <p className="font-handwriting text-lg sm:text-xl text-[#F8F6F0] leading-relaxed px-1">
              {activeSection.message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
