import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, X } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';

export const ThreeSecretGifts3D: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [openedGifts, setOpenedGifts] = useState<number[]>([]);

  const toggleGift = (id: number) => {
    if (!openedGifts.includes(id)) {
      setOpenedGifts((prev) => [...prev, id]);
    }
  };

  const memoryPhoto = birthdayConfig.gallery.photos[2] ?? birthdayConfig.gallery.photos[0];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full btn-platinum-silver text-xs font-semibold tracking-wider cursor-pointer touch-manipulation"
      >
        <Gift className="w-3.5 h-3.5 text-[#E8C98B]" />
        <span>3 Secret Gifts 🎁</span>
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
                  className="relative max-w-lg w-full p-6 rounded-3xl glass-panel-glow border border-[#D4AF70]/55 text-center"
                >
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="absolute top-4 right-4 p-1.5 rounded-full bg-[#101014] border border-[#C8CDD5]/35 text-[#F8F6F0] cursor-pointer"
                    aria-label="Close three secret gifts"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8C98B] uppercase mb-4">
                    ✦ Three Secret Gifts For Hassini ✦
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {/* Gift 1: Special Birthday Wish */}
                    <button
                      type="button"
                      onClick={() => toggleGift(1)}
                      className="p-4 rounded-2xl bg-[#101014]/90 border border-[#D4AF70]/50 hover:border-[#E8C98B] transition-all cursor-pointer flex flex-col items-center justify-center min-h-[140px]"
                    >
                      {openedGifts.includes(1) ? (
                        <motion.p
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="font-handwriting text-lg text-[#F8F6F0]"
                        >
                          Happy Birthday, my Hassini! Eppovum happy-ah iru ❤️
                        </motion.p>
                      ) : (
                        <>
                          <span className="text-3xl mb-2">🎁</span>
                          <span className="text-xs font-bold text-[#E8C98B]">Gift 1</span>
                        </>
                      )}
                    </button>

                    {/* Gift 2: Heart Animation with Approved Memory Photo */}
                    <button
                      type="button"
                      onClick={() => toggleGift(2)}
                      className="p-4 rounded-2xl bg-[#101014]/90 border border-[#D4AF70]/50 hover:border-[#E8C98B] transition-all cursor-pointer flex flex-col items-center justify-center min-h-[140px]"
                    >
                      {openedGifts.includes(2) ? (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.7 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="flex flex-col items-center"
                        >
                          <img
                            src={memoryPhoto.url}
                            alt={memoryPhoto.caption}
                            className="w-16 h-20 object-contain rounded-lg mb-1"
                          />
                          <span className="text-[11px] text-[#E8C98B] font-semibold">
                            {memoryPhoto.caption}
                          </span>
                        </motion.div>
                      ) : (
                        <>
                          <span className="text-3xl mb-2">💝</span>
                          <span className="text-xs font-bold text-[#E8C98B]">Gift 2</span>
                        </>
                      )}
                    </button>

                    {/* Gift 3: Personal Message from Angry Bird */}
                    <button
                      type="button"
                      onClick={() => toggleGift(3)}
                      className="p-4 rounded-2xl bg-[#101014]/90 border border-[#D4AF70]/50 hover:border-[#E8C98B] transition-all cursor-pointer flex flex-col items-center justify-center min-h-[140px]"
                    >
                      {openedGifts.includes(3) ? (
                        <motion.p
                          initial={{ opacity: 0, rotate: -6, scale: 0.85 }}
                          animate={{ opacity: 1, rotate: 0, scale: 1 }}
                          className="font-handwriting text-lg text-[#F8F6F0]"
                        >
                          Un Angry Bird 🐦❤️ eppovum un koodave iruppen, Rani maadhiri paathuppen!
                        </motion.p>
                      ) : (
                        <>
                          <span className="text-3xl mb-2">🎀</span>
                          <span className="text-xs font-bold text-[#E8C98B]">Gift 3</span>
                        </>
                      )}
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
