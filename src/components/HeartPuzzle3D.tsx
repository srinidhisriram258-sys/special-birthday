import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, RotateCcw } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';

const INITIAL_ORDER = [1, 3, 0, 2]; // 2x2 interactive puzzle tiles
const SOLVED_ORDER = [0, 1, 2, 3];

export const HeartPuzzle3D: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [tiles, setTiles] = useState<number[]>(INITIAL_ORDER);
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);

  const photoUrl = birthdayConfig.gallery.photos[0].url;
  const isSolved = tiles.every((val, idx) => val === SOLVED_ORDER[idx]);

  const handleTileTap = (slotIdx: number) => {
    if (isSolved) return;
    if (selectedSlot === null) {
      setSelectedSlot(slotIdx);
      return;
    }
    if (selectedSlot === slotIdx) {
      setSelectedSlot(null);
      return;
    }
    setTiles((prev) => {
      const next = [...prev];
      const temp = next[selectedSlot];
      next[selectedSlot] = next[slotIdx];
      next[slotIdx] = temp;
      return next;
    });
    setSelectedSlot(null);
  };

  const resetPuzzle = () => {
    setTiles(INITIAL_ORDER);
    setSelectedSlot(null);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full btn-platinum-silver text-[11px] font-semibold tracking-wider cursor-pointer touch-manipulation"
      >
        <Heart className="w-3.5 h-3.5 text-[#E8C98B] fill-[#D4AF70]" />
        <span>Heart Puzzle 🧩</span>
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
                  className="relative max-w-md w-full p-6 rounded-3xl glass-panel-glow border border-[#D4AF70]/55 text-center"
                >
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="absolute top-4 right-4 p-1.5 rounded-full bg-[#101014] border border-[#C8CDD5]/35 text-[#F8F6F0] cursor-pointer"
                    aria-label="Close heart puzzle"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8C98B] uppercase mb-2">
                    ✦ Memory Heart Puzzle ✦
                  </p>
                  <p className="text-xs text-[#C8CDD5] mb-4">
                    {isSolved
                      ? 'Completed! ❤️'
                      : 'Tap two tiles to swap and assemble the memory!'}
                  </p>

                  {/* 2x2 Touch-Friendly Swap Puzzle */}
                  <div
                    className={`mx-auto w-56 h-72 grid grid-cols-2 gap-1 p-1.5 rounded-2xl border-2 transition-all duration-500 ${
                      isSolved
                        ? 'border-[#E8C98B] shadow-[0_0_40px_rgba(212,175,112,0.75)]'
                        : 'border-[#D4AF70]/45 bg-[#101014]'
                    }`}
                  >
                    {tiles.map((pieceId, slotIdx) => {
                      const row = Math.floor(pieceId / 2);
                      const col = pieceId % 2;
                      const isSel = selectedSlot === slotIdx;

                      return (
                        <button
                          key={slotIdx}
                          type="button"
                          onClick={() => handleTileTap(slotIdx)}
                          className={`relative w-full h-full rounded-lg overflow-hidden border transition-all cursor-pointer touch-manipulation ${
                            isSel
                              ? 'border-[#E8C98B] scale-95 ring-2 ring-[#E8C98B]'
                              : 'border-[#D4AF70]/25'
                          }`}
                          style={{
                            backgroundImage: `url('${photoUrl}')`,
                            backgroundSize: '200% 200%',
                            backgroundPosition: `${col * 100}% ${row * 100}%`,
                          }}
                          aria-label={`Puzzle tile ${slotIdx + 1}`}
                        />
                      );
                    })}
                  </div>

                  {isSolved && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4 p-3 rounded-2xl bg-[#070707]/85 border border-[#D4AF70]/50"
                    >
                      <p className="font-handwriting text-xl text-[#E8C98B]">
                        Happy Birthday, my Hassini! ❤️
                      </p>
                    </motion.div>
                  )}

                  <button
                    type="button"
                    onClick={resetPuzzle}
                    className="mt-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full btn-platinum-silver text-xs font-semibold cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Shuffle Again</span>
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
