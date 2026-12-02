import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Sparkles, Heart, RotateCcw, ArrowRight } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';
import { FireworksCanvas } from './FireworksCanvas';
import { WhiteRabbit3D } from './WhiteRabbit3D';
import { fireHeartConfetti, fireSparkleBurst } from '../utils/confetti';

interface MemoriesGalleryProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MemoriesGallery: React.FC<MemoriesGalleryProps> = ({ isOpen, onClose }) => {
  const photos = birthdayConfig.memoriesGallery.photos;
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [showFinale, setShowFinale] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Reset to first memory whenever the vault is freshly opened
  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(0);
      setShowFinale(false);
    }
  }, [isOpen]);

  const handleNext = useCallback(() => {
    if (showFinale) return;
    if (currentIndex < photos.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      fireSparkleBurst(0.5, 0.45);
    } else {
      // Transition into Final Emotional Surprise after the 9th memory
      setShowFinale(true);
      fireHeartConfetti();
    }
  }, [currentIndex, photos.length, showFinale]);

  const handlePrev = useCallback(() => {
    if (showFinale) {
      setShowFinale(false);
      setCurrentIndex(photos.length - 1);
      return;
    }
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex, photos.length, showFinale]);

  const handleReplayMemories = () => {
    setShowFinale(false);
    setCurrentIndex(0);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, handleNext, handlePrev]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartXRef.current = null;
  };

  const activePhoto = photos[currentIndex];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.15 : 0.4 }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[110] bg-[#080E22]/92 backdrop-blur-xl overflow-y-auto overflow-x-hidden px-4 py-6 sm:py-10 flex flex-col items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Our Little Memories Cinematic Experience"
        >
          {/* Gentle Rose-Gold Fireworks on Finale */}
          {showFinale && !reducedMotion && <FireworksCanvas active={true} />}

          {/* Soft Plum & Rose-Gold Ambient Lighting */}
          <div
            className="fixed inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 35%, rgba(81, 35, 63, 0.35) 0%, rgba(216, 177, 140, 0.08) 45%, rgba(8, 14, 34, 0.85) 100%)',
            }}
          />

          {/* Top Controls */}
          <div className="relative z-20 w-full max-w-3xl flex items-center justify-between mb-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#101C3C]/85 border border-[#D8B18C]/40 text-[11px] font-semibold tracking-[0.18em] text-[#D8B18C] uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#E83E91]" />
              <span>
                {showFinale ? 'Forever Yours ❤️' : `Memory ${currentIndex + 1} / ${photos.length}`}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#101C3C]/90 hover:bg-[#51233F]/80 border border-[#D8B18C]/45 text-[#FFF4F7] text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer shadow-lg"
              aria-label="Close Memories Experience"
            >
              <X className="w-4 h-4 text-[#D8B18C]" />
              <span>Close</span>
            </button>
          </div>

          {!showFinale ? (
            /* SINGLE-PHOTO CINEMATIC REVEAL */
            <div className="relative z-20 w-full max-w-2xl flex flex-col items-center">
              <div className="text-center mb-4">
                <h2 className="font-cursive text-3xl sm:text-5xl text-neon-pink font-normal">
                  {birthdayConfig.memoriesGallery.heading}
                </h2>
                <p className="text-xs sm:text-sm text-[#FFF4F7]/75 font-light">
                  {birthdayConfig.memoriesGallery.subtitle}
                </p>
              </div>

              {/* Floating Polaroid Frame (Original Aspect Ratio, object-contain, Unmodified Photo) */}
              <div className="relative w-full flex items-center justify-center">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className="hidden sm:flex mr-3 w-11 h-11 rounded-full bg-[#101C3C]/85 hover:bg-[#51233F]/80 disabled:opacity-30 border border-[#D8B18C]/45 text-[#FFF4F7] items-center justify-center transition-all cursor-pointer shrink-0 shadow-lg"
                  aria-label="Previous memory"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePhoto.id}
                    initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.94, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.96, y: -12 }}
                    transition={{ duration: reducedMotion ? 0.2 : 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full max-w-md p-3.5 sm:p-5 pb-5 rounded-3xl bg-gradient-to-br from-[#101C3C]/80 via-[#51233F]/50 to-[#080E22]/90 border border-[#D8B18C]/45 shadow-[0_24px_60px_rgba(8,14,34,0.8),0_0_35px_rgba(232,62,145,0.18)] flex flex-col items-center"
                  >
                    <div className="w-full h-[50vh] sm:h-[54vh] max-h-[460px] rounded-2xl overflow-hidden bg-[#080E22]/90 border border-[#D8B18C]/25 flex items-center justify-center p-1">
                      <img
                        src={activePhoto.src}
                        alt={activePhoto.alt}
                        className="w-full h-full object-contain rounded-xl"
                      />
                    </div>

                    <div className="mt-4 w-full flex items-center justify-between gap-2 px-1">
                      <p className="font-handwriting text-xl sm:text-2xl text-[#FFF4F7]">
                        {activePhoto.caption}
                      </p>
                      <Heart className="w-4 h-4 text-[#E83E91] fill-[#E83E91] shrink-0" />
                    </div>
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={handleNext}
                  className="hidden sm:flex ml-3 w-11 h-11 rounded-full bg-[#101C3C]/85 hover:bg-[#E83E91]/40 border border-[#D8B18C]/45 text-[#FFF4F7] items-center justify-center transition-all cursor-pointer shrink-0 shadow-lg"
                  aria-label="Next memory"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile & Bottom Navigation Controls */}
              <div className="mt-5 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className="sm:hidden w-10 h-10 rounded-full bg-[#101C3C]/85 disabled:opacity-30 border border-[#D8B18C]/40 text-[#FFF4F7] flex items-center justify-center cursor-pointer"
                  aria-label="Previous memory"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full btn-neon-pink text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#FFF4F7] uppercase cursor-pointer shadow-lg"
                >
                  <span>
                    {currentIndex < photos.length - 1 ? 'Next Memory ✨' : 'Open Final Surprise ❤️'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* FEATURE 5 — FINAL EMOTIONAL SURPRISE (Gradual Staggered Reveal) */
            <motion.div
              key="emotional-finale"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-30 max-w-xl w-full p-6 sm:p-10 rounded-3xl glass-panel-glow border border-[#D8B18C]/50 shadow-[0_25px_80px_rgba(8,14,34,0.85)] flex flex-col items-center text-center"
            >
              {/* Gentle Glowing 3D Heart */}
              <motion.div
                animate={reducedMotion ? undefined : { scale: [1, 1.14, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                className="mb-4 p-3.5 rounded-full bg-[#51233F]/60 border border-[#D8B18C]/50 shadow-[0_0_28px_rgba(232,62,145,0.45)]"
              >
                <Heart className="w-8 h-8 text-[#F5A6C8] fill-[#E83E91]" />
              </motion.div>

              {/* Gradual Reveal 1: Main Emotional Message */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reducedMotion ? 0 : 0.3, duration: 0.8 }}
                className="font-handwriting text-2xl sm:text-4xl text-[#FFF4F7] leading-snug mb-4"
              >
                Every picture is a memory. But my favourite memory is you. ❤️
              </motion.p>

              {/* Gradual Reveal 2: Heartfelt Paragraph */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reducedMotion ? 0 : 1.0, duration: 0.8 }}
                className="text-xs sm:text-base text-[#FFF4F7]/85 font-light leading-relaxed max-w-md mb-5"
              >
                No matter how many birthdays come and go, I hope you always remember how special you
                are. You deserve all the happiness, love and beautiful moments in this world.
              </motion.p>

              {/* Gradual Reveal 3: Final Heading */}
              <motion.h3
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: reducedMotion ? 0 : 1.7, duration: 0.8 }}
                className="font-cursive text-4xl sm:text-5xl text-neon-gold font-normal mb-5"
              >
                Happy Birthday, My Favourite Person! ❤️
              </motion.h3>

              {/* Teddy Bear & White Rabbit Together Near Final Message */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: reducedMotion ? 0 : 2.1, duration: 0.7 }}
                className="flex items-center justify-center gap-4 mb-6"
              >
                <div className="flex flex-col items-center">
                  <span className="text-4xl sm:text-5xl drop-shadow-[0_0_12px_rgba(216,177,140,0.45)]">
                    🧸
                  </span>
                </div>
                <WhiteRabbit3D size={84} />
              </motion.div>

              {/* Action Buttons: Replay Memories & Return to Celebration */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reducedMotion ? 0 : 2.3, duration: 0.6 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full"
              >
                <button
                  type="button"
                  onClick={handleReplayMemories}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#101C3C]/85 hover:bg-[#51233F]/80 border border-[#D8B18C]/45 text-[#FFF4F7] text-xs font-semibold tracking-wider uppercase cursor-pointer transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#D8B18C]" />
                  <span>Replay Memories</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full btn-neon-pink text-xs font-semibold tracking-[0.14em] text-[#FFF4F7] uppercase cursor-pointer shadow-lg"
                >
                  <span>Return to Celebration ❤️</span>
                </button>
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
