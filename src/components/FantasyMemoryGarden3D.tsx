import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';

interface GardenZoneItem {
  id: string;
  label: string;
  emoji: string;
  message: string;
}

const FLOWERS: GardenZoneItem[] = [
  {
    id: 'f1',
    label: 'Gold Rose',
    emoji: '🌹',
    message: 'Un sirippu dhaan en life-oda romba azhagana magic, Hassini ❤️',
  },
  {
    id: 'f2',
    label: 'Silver Lotus',
    emoji: '🪷',
    message: 'August 4, 2024-la start aana namma story eppovum en manasula irukkum ✨',
  },
  {
    id: 'f3',
    label: 'Violet Blossom',
    emoji: '🌺',
    message: 'Un dreams ellame nijamaaga, nee eppovum happy-ah irukkanum di 💖',
  },
];

const TREE_LEAVES: GardenZoneItem[] = [
  {
    id: 'l1',
    label: 'First Meet',
    emoji: '🍃',
    message: 'Namma first meet tuition-la nadandhadhu eppovume marakkaadhu ✨',
  },
  {
    id: 'l2',
    label: 'Confession',
    emoji: '💛',
    message: 'Unkitta love sonnadhu kooda tuition-la dhaan, Hassini ❤️',
  },
  {
    id: 'l3',
    label: 'Together',
    emoji: '💖',
    message: 'Happy moments-layum kashtamaana situations-layum namma serndhu irukkom 🥹',
  },
];

export const FantasyMemoryGarden3D: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [bloomedIds, setBloomedIds] = useState<string[]>([]);
  const [activeMessage, setActiveMessage] = useState<string>(
    'Indha garden-la irukkura flowers, tree leaves, lake & star-ah tap pannu di, Hassini! ✨'
  );
  const [lakeRipple, setLakeRipple] = useState(0);

  const handleFlowerTap = (item: GardenZoneItem) => {
    if (!bloomedIds.includes(item.id)) {
      setBloomedIds((prev) => [...prev, item.id]);
    }
    setActiveMessage(item.message);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full btn-neon-pink text-xs font-bold tracking-wider cursor-pointer touch-manipulation"
      >
        <Sparkles className="w-3.5 h-3.5" />
        <span>Explore 3D Fantasy Garden 🌸</span>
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
                className="fixed inset-0 z-[200] bg-[#070707]/94 backdrop-blur-xl flex items-center justify-center p-3 sm:p-4"
              >
                <motion.div
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.92, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-xl w-full max-h-[88dvh] overflow-y-auto p-5 sm:p-6 rounded-3xl glass-panel-glow border border-[#D4AF70]/55 text-center"
                >
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="absolute top-4 right-4 p-1.5 rounded-full bg-[#101014] border border-[#C8CDD5]/35 text-[#F8F6F0] cursor-pointer z-20"
                    aria-label="Close fantasy garden"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8C98B] uppercase mb-1">
                    ✦ Namma Ninaivugal Thottam ✦
                  </p>
                  <h3 className="font-cursive text-3xl text-neon-gold mb-3">
                    Hassini&apos;s 3D Fantasy Garden ❤️
                  </h3>

                  {/* Shooting Star Wish */}
                  <button
                    type="button"
                    onClick={() =>
                      setActiveMessage('Shooting Star Wish: Un dreams ellame nijamaaganum, my Hassini! 🌠❤️')
                    }
                    className="relative w-full py-2 mb-3 rounded-2xl bg-gradient-to-r from-[#070707] via-[#151226] to-[#070707] border border-[#D4AF70]/35 overflow-hidden cursor-pointer flex items-center justify-center gap-2 text-xs text-[#E8C98B]"
                  >
                    <motion.span
                      animate={reducedMotion ? undefined : { x: [-20, 20, -20] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      🌠
                    </motion.span>
                    <span>Tap Shooting Star for a Birthday Wish ✨</span>
                  </button>

                  {/* A & E: Touch-to-Bloom Flowers + Memory Flower Path */}
                  <div className="p-3 rounded-2xl bg-[#101014]/85 border border-[#D4AF70]/35 mb-3">
                    <p className="text-[10px] font-bold tracking-widest text-[#C8CDD5] uppercase mb-2">
                      Memory Flower Path · Touch to Bloom
                    </p>
                    <div className="flex items-center justify-center gap-3 flex-wrap">
                      {FLOWERS.map((f) => {
                        const isBloomed = bloomedIds.includes(f.id);
                        return (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => handleFlowerTap(f)}
                            className={`px-3 py-2 rounded-2xl border transition-all cursor-pointer flex items-center gap-1.5 text-xs ${
                              isBloomed
                                ? 'bg-[#D4AF70]/25 border-[#E8C98B] scale-105 text-[#F8F6F0] shadow-[0_0_16px_rgba(212,175,112,0.45)]'
                                : 'bg-[#070707]/80 border-[#C8CDD5]/30 text-[#C8CDD5] hover:border-[#D4AF70]'
                            }`}
                          >
                            <span className="text-lg">{isBloomed ? f.emoji : '🌱'}</span>
                            <span>{f.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* B & C: Memory Tree + Butterfly Memory Trail */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                    <div className="p-3 rounded-2xl bg-[#101014]/85 border border-[#D4AF70]/35">
                      <p className="text-[10px] font-bold tracking-widest text-[#E8C98B] uppercase mb-2">
                        🌳 Memory Tree Leaves
                      </p>
                      <div className="flex flex-wrap justify-center gap-1.5">
                        {TREE_LEAVES.map((leaf) => (
                          <button
                            key={leaf.id}
                            type="button"
                            onClick={() => setActiveMessage(leaf.message)}
                            className="px-2.5 py-1.5 rounded-full bg-[#070707]/85 border border-[#D4AF70]/45 text-[11px] text-[#F8F6F0] hover:border-[#E8C98B] cursor-pointer"
                          >
                            {leaf.emoji} {leaf.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Butterfly Memory Trail */}
                    <div className="p-3 rounded-2xl bg-[#101014]/85 border border-[#D4AF70]/35 flex flex-col items-center justify-center">
                      <p className="text-[10px] font-bold tracking-widest text-[#C8CDD5] uppercase mb-2">
                        🦋 Butterfly Memory Trail
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveMessage(
                            'Indha golden path-la parakkura ovvoru butterfly-um unakkaga oru memory thookittu varudhu, chellam! 🦋💛'
                          )
                        }
                        className="px-4 py-2 rounded-full btn-platinum-silver text-xs font-semibold cursor-pointer"
                      >
                        Tap Trail Butterfly 🦋
                      </button>
                    </div>
                  </div>

                  {/* D: Reflective Heart Lake */}
                  <button
                    type="button"
                    onClick={() => {
                      setLakeRipple((r) => r + 1);
                      setActiveMessage(
                        'Heart Lake Message: En life-la nee kidaichadhu dhaan God’s Gift, Hassini! ❤️🌊'
                      );
                    }}
                    className="relative w-full py-3.5 px-4 mb-3 rounded-2xl bg-gradient-to-b from-[#0C1524] to-[#070707] border border-[#C8CDD5]/40 overflow-hidden cursor-pointer flex items-center justify-center gap-2"
                  >
                    {lakeRipple > 0 && (
                      <motion.span
                        key={lakeRipple}
                        initial={{ scale: 0.4, opacity: 0.85 }}
                        animate={{ scale: 2.4, opacity: 0 }}
                        transition={{ duration: 0.9 }}
                        className="absolute w-16 h-8 rounded-[50%] border border-[#E8C98B]"
                      />
                    )}
                    <span className="text-sm text-[#E8C98B] font-semibold">
                      🌊 Heart Lake · Tap Water for Ripples 💛
                    </span>
                  </button>

                  {/* Active Garden Reveal Box */}
                  <motion.div
                    key={activeMessage}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3.5 rounded-2xl bg-[#070707]/85 border border-[#D4AF70]/50"
                  >
                    <p className="font-handwriting text-xl text-[#F8F6F0] leading-snug">
                      {activeMessage}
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
