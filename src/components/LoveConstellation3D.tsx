import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, X, Star } from 'lucide-react';

interface ConstellationNode {
  id: string;
  x: number;
  y: number;
  label: string;
  detail: string;
  isMain?: boolean;
}

const NODES: ConstellationNode[] = [
  {
    id: 'start',
    x: 50,
    y: 28,
    label: 'August 4, 2024',
    detail: 'August 4, 2024 – Namma story start aana special day ❤️',
    isMain: true,
  },
  {
    id: 'talk',
    x: 26,
    y: 24,
    label: 'First Conversations',
    detail: 'Rendu perum neraya pesi siricha namma first conversations ✨',
  },
  {
    id: 'tuition',
    x: 20,
    y: 48,
    label: 'First Tuition Meet',
    detail: 'Namma first meet tuition-la dhaan nadandhuchu — marakka mudiyadha moment 💫',
  },
  {
    id: 'confess',
    x: 76,
    y: 26,
    label: 'Love Confession',
    detail: 'Unkitta en love-ah sonnadhu kooda tuition-la dhaan ❤️',
  },
  {
    id: 'together',
    x: 50,
    y: 74,
    label: 'Always Together',
    detail: 'Evlo kastamaana situations vandhaalum adhai thaandi namma serndhu irukkom 💛',
  },
];

const HEART_POLYLINE = '50,30 34,18 18,28 20,48 50,74 80,48 82,28 66,18 50,30';

export const LoveConstellation3D: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string>('start');

  const selectedNode = NODES.find((n) => n.id === selectedId) ?? NODES[0];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full btn-platinum-silver text-xs font-semibold tracking-wider cursor-pointer touch-manipulation"
      >
        <Star className="w-3.5 h-3.5 text-[#E8C98B] fill-[#D4AF70]" />
        <span>Our Love Constellation ✨</span>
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
                  className="relative max-w-lg w-full p-5 sm:p-7 rounded-3xl glass-panel-glow border border-[#D4AF70]/55 text-center overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] text-[#E8C98B] uppercase">
                      <Sparkles className="w-3.5 h-3.5 text-[#D4AF70]" />
                      <span>Our Love Constellation</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="p-1.5 rounded-full bg-[#101014] border border-[#C8CDD5]/35 text-[#F8F6F0] cursor-pointer"
                      aria-label="Close constellation"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Interactive 3D Night Sky Heart Constellation */}
                  <div
                    className="relative w-full h-64 sm:h-72 rounded-2xl bg-gradient-to-b from-[#070707] via-[#0E111B] to-[#070707] border border-[#D4AF70]/35 overflow-hidden mb-4"
                    style={{ perspective: 900 }}
                  >
                    {/* Subtle Background Stars */}
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                      {Array.from({ length: 28 }).map((_, i) => (
                        <circle
                          key={i}
                          cx={(i * 37 + 11) % 96 + 2}
                          cy={(i * 53 + 7) % 92 + 4}
                          r={i % 4 === 0 ? 0.55 : 0.35}
                          fill={i % 2 === 0 ? '#E8C98B' : '#C8CDD5'}
                          opacity={0.55}
                        />
                      ))}

                      {/* Shooting Star */}
                      {!reducedMotion && (
                        <motion.line
                          x1="10"
                          y1="14"
                          x2="28"
                          y2="24"
                          stroke="#E8C98B"
                          strokeWidth="0.45"
                          strokeLinecap="round"
                          initial={{ opacity: 0, pathLength: 0 }}
                          animate={{ opacity: [0, 1, 0], x: [0, 52], y: [0, 26] }}
                          transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 3.5 }}
                        />
                      )}

                      {/* Gold & Silver Heart Constellation Lines */}
                      <polyline
                        points={HEART_POLYLINE}
                        fill="none"
                        stroke="#D4AF70"
                        strokeWidth="0.55"
                        strokeOpacity="0.65"
                        strokeDasharray="1.8 1.4"
                      />
                      <line
                        x1="26"
                        y1="24"
                        x2="76"
                        y2="26"
                        stroke="#C8CDD5"
                        strokeWidth="0.4"
                        strokeOpacity="0.45"
                      />
                    </svg>

                    {/* Clickable Star Nodes */}
                    {NODES.map((node) => {
                      const isSelected = node.id === selectedId;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => setSelectedId(node.id)}
                          style={{ left: `${node.x}%`, top: `${node.y}%` }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none"
                          aria-label={node.label}
                        >
                          <span
                            className={`block rounded-full transition-all duration-300 ${
                              node.isMain
                                ? 'w-5 h-5 bg-[#E8C98B] shadow-[0_0_20px_rgba(232,201,139,0.95)]'
                                : isSelected
                                  ? 'w-4 h-4 bg-[#E8A2B8] shadow-[0_0_16px_rgba(232,162,184,0.9)]'
                                  : 'w-3 h-3 bg-[#C8CDD5] shadow-[0_0_10px_rgba(200,205,213,0.75)] group-hover:scale-125'
                            }`}
                          />
                          <span className="mt-1 block whitespace-nowrap text-[9px] sm:text-[10px] font-semibold text-[#F8F6F0]/90 bg-[#070707]/80 px-1.5 py-0.5 rounded border border-[#D4AF70]/30">
                            {node.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Selected Star Message */}
                  <div className="p-3.5 rounded-2xl bg-[#101014]/90 border border-[#D4AF70]/40">
                    <p className="text-[11px] font-bold tracking-wider text-[#E8C98B] uppercase mb-1">
                      {selectedNode.label}
                    </p>
                    <p className="font-handwriting text-xl text-[#F8F6F0] leading-snug">
                      {selectedNode.detail}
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
