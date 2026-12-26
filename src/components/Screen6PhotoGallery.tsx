import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Sparkles, ArrowRight, Heart } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';
import type { GalleryPhoto } from '../config/birthday';
import { LotusBloom } from './LotusBloom';
import { HologramMemoryProjector3D } from './HologramMemoryProjector3D';
import { HeartPuzzle3D } from './HeartPuzzle3D';

interface Screen6PhotoGalleryProps {
  onContinue: () => void;
}

// 9 Heart-Curve Coordinates forming a clear, balanced heart above the blooming lotus
const HEART_POSITIONS: {
  x: number; // % left
  y: number; // % top
  isCenter?: boolean;
  delay: number;
}[] = [
  { x: 50, y: 23, isCenter: true, delay: 0.05 }, // 1. Center Dip (Hero)
  { x: 30, y: 12, delay: 0.14 },                 // 2. Left Lobe Peak
  { x: 70, y: 12, delay: 0.22 },                 // 3. Right Lobe Peak
  { x: 13, y: 27, delay: 0.3 },                  // 4. Far-Left Curve
  { x: 87, y: 27, delay: 0.38 },                 // 5. Far-Right Curve
  { x: 22, y: 46, delay: 0.46 },                 // 6. Left Mid-Heart
  { x: 78, y: 46, delay: 0.54 },                 // 7. Right Mid-Heart
  { x: 37, y: 63, delay: 0.62 },                 // 8. Left Lower Taper
  { x: 63, y: 63, delay: 0.7 },                  // 9. Right Lower Taper
];

export const Screen6PhotoGallery: React.FC<Screen6PhotoGalleryProps> = ({ onContinue }) => {
  const photos = birthdayConfig.gallery.photos;
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [viewedIndices, setViewedIndices] = useState<Set<number>>(() => new Set([0]));
  const [bloomReady, setBloomReady] = useState<boolean>(false);
  const [skipBloom, setSkipBloom] = useState<boolean>(false);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const openPhotoAt = useCallback(
    (idx: number) => {
      const normalized = ((idx % photos.length) + photos.length) % photos.length;
      setSelectedIndex(normalized);
      setLightboxOpen(true);
      setViewedIndices((prev) => {
        if (prev.has(normalized)) return prev;
        const copy = new Set(prev);
        copy.add(normalized);
        return copy;
      });
    },
    [photos.length]
  );

  const nextPhoto = useCallback(() => {
    openPhotoAt(selectedIndex + 1);
  }, [openPhotoAt, selectedIndex]);

  const prevPhoto = useCallback(() => {
    openPhotoAt(selectedIndex - 1);
  }, [openPhotoAt, selectedIndex]);

  // Keyboard navigation for viewer
  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        nextPhoto();
      } else if (e.key === 'ArrowLeft') {
        prevPhoto();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, nextPhoto, prevPhoto]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) {
        nextPhoto();
      } else {
        prevPhoto();
      }
    }
    touchStartXRef.current = null;
  };

  const currentPhoto: GalleryPhoto = photos[selectedIndex];
  const hasViewedAll = viewedIndices.size === photos.length;
  const memoryLabel = `MEMORY ${String(selectedIndex + 1).padStart(2, '0')} / ${String(photos.length).padStart(2, '0')}`;

  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-2 sm:px-6 py-8 text-center overflow-hidden">
      {/* Subtle Midnight Navy & Rose-Gold Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 45%, rgba(216, 177, 140, 0.12) 0%, rgba(232, 62, 145, 0.08) 45%, rgba(8, 14, 34, 0.62) 85%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: reducedMotion ? 0.2 : 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-5xl w-full flex flex-col items-center"
      >
        {/* Header & Skip Bloom */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-1">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#101C3C]/75 border border-[#D8B18C]/40 text-[11px] font-semibold tracking-[0.2em] text-[#D8B18C] uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#E83E91]" />
            <span>Namma Ninaivugal · {photos.length} Photos</span>
          </div>

          {!bloomReady && (
            <button
              type="button"
              onClick={() => {
                setSkipBloom(true);
                setBloomReady(true);
              }}
              className="px-3.5 py-1 rounded-full bg-[#51233F]/75 hover:bg-[#E83E91]/40 border border-[#D8B18C]/45 text-[11px] font-semibold tracking-wider text-[#FFF4F7] uppercase transition-all cursor-pointer"
            >
              Skip Bloom ✨
            </button>
          )}
        </div>

        <h2 className="font-cursive text-3xl sm:text-4xl text-neon-pink font-normal mb-0.5">
          Namma Azhagana Ninaivugal ❤️
        </h2>
        <p className="text-xs sm:text-sm text-[#FFF4F7]/80 font-light mb-1.5 max-w-md">
          Ovvora photo-vayum tap panni perusa paaru di.
        </p>

        {/* HEART-SHAPED 9-PHOTO ARRANGEMENT + FULL-BLOOM LOTUS */}
        <div className="relative w-full max-w-[350px] sm:max-w-[620px] md:max-w-[680px] h-[325px] sm:h-[400px] md:h-[420px] flex items-end justify-center my-1">
          {/* Glowing Heart Outline Guide (subtle rose-gold curve) */}
          {bloomReady && (
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
              preserveAspectRatio="none"
            >
              <path
                d="M 50 88 C 22 70, 8 46, 12 28 C 16 12, 34 8, 50 24 C 66 8, 84 12, 88 28 C 92 46, 78 70, 50 88 Z"
                fill="none"
                stroke="#D8B18C"
                strokeWidth="0.45"
                strokeDasharray="1.5 1.5"
              />
            </svg>
          )}

          {/* Blooming Lotus at Base / Behind Heart Tip */}
          <div className="relative z-10 flex justify-center w-full pointer-events-none">
            <LotusBloom skipBloom={skipBloom} onBloomReady={() => setBloomReady(true)} />
          </div>

          {/* 9 Borderless Floating Photographs Forming the Heart */}
          {bloomReady &&
            photos.map((photo, idx) => {
              const pos = HEART_POSITIONS[idx] || { x: 50, y: 50, delay: 0 };
              const isCenter = Boolean(pos.isCenter);

              return (
                <motion.button
                  key={photo.id}
                  type="button"
                  onClick={() => openPhotoAt(idx)}
                  initial={{
                    opacity: 0,
                    scale: reducedMotion ? 1 : 0.35,
                    left: '50%',
                    top: '80%',
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                  }}
                  transition={{
                    delay: skipBloom || reducedMotion ? 0 : pos.delay,
                    duration: reducedMotion ? 0.2 : 0.75,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={reducedMotion ? undefined : { scale: 1.12, zIndex: 40 }}
                  whileTap={{ scale: 0.94 }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none group ${
                    isCenter ? 'z-30' : 'z-20'
                  }`}
                  aria-label={`Open ${photo.caption}`}
                  title={photo.caption}
                >
                  <motion.div
                    animate={
                      reducedMotion
                        ? undefined
                        : { y: [idx % 2 === 0 ? -3 : 3, idx % 2 === 0 ? 3 : -3, idx % 2 === 0 ? -3 : 3] }
                    }
                    transition={{
                      duration: 3.6 + (idx % 3) * 0.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="relative flex flex-col items-center"
                  >
                    <img
                      src={photo.url}
                      alt={photo.caption}
                      loading="lazy"
                      className={`object-contain rounded-xl transition-all duration-300 ${
                        isCenter
                          ? 'w-[74px] h-[96px] sm:w-[112px] sm:h-[144px] md:w-[126px] md:h-[160px]'
                          : 'w-[54px] h-[70px] sm:w-[82px] sm:h-[106px] md:w-[92px] md:h-[118px]'
                      }`}
                      style={{
                        filter: isCenter
                          ? 'drop-shadow(0 12px 24px rgba(8, 14, 34, 0.9)) drop-shadow(0 0 18px rgba(245, 166, 200, 0.45))'
                          : 'drop-shadow(0 10px 18px rgba(8, 14, 34, 0.85)) drop-shadow(0 0 12px rgba(216, 177, 140, 0.28))',
                      }}
                    />
                  </motion.div>
                </motion.button>
              );
            })}
        </div>

        {/* Final Messages after exploring all 9 memories */}
        <AnimatePresence>
          {hasViewedAll && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 mb-4 px-5 py-3 rounded-2xl bg-[#51233F]/60 border border-[#D8B18C]/50 shadow-lg max-w-xl space-y-1"
            >
              <p className="font-handwriting text-xl sm:text-2xl text-[#FFF4F7]">
                Ovvoru petal-layum oru ninaivu irukku. Ovvoru ninaivum enna un kitta kondu varudhu. ❤️
              </p>
              <p className="text-xs sm:text-sm text-[#D8B18C] font-light">
                Poo romba azhaga irukku, aana en manasukku romba azhagana ninaivu eppovume nee dhaan, Hassini. ❤️
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hologram Projector & Heart Puzzle */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
          <HologramMemoryProjector3D />
          <HeartPuzzle3D />
        </div>

        {/* Continue to Screen 7 */}
        <button
          type="button"
          onClick={onContinue}
          className="relative z-30 mt-2 mb-24 sm:mb-2 group inline-flex items-center gap-2 px-5 sm:px-7 py-2.5 sm:py-3 rounded-full btn-neon-pink font-semibold text-[11px] sm:text-sm tracking-[0.12em] shadow-xl cursor-pointer touch-manipulation pointer-events-auto"
        >
          <span>GIFT-AH OPEN PANNU DI! 🎁</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>

      {/* Borderless Full-Screen Photo Viewer (Portaled above fixed MusicPlayer & Teddy) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxOpen(false)}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="fixed inset-0 z-[200] bg-[#080E22]/94 backdrop-blur-xl flex flex-col items-center justify-center p-4"
              >
                <div
                  className="absolute top-4 inset-x-4 flex items-center justify-between z-[210]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="px-3.5 py-1 rounded-full bg-[#101C3C]/85 border border-[#D8B18C]/40 text-xs font-semibold text-[#D8B18C] tracking-wider">
                    {memoryLabel}
                  </span>

                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#101C3C]/90 hover:bg-[#51233F]/80 text-[#FFF4F7] text-xs font-semibold tracking-wider uppercase transition-all border border-[#D8B18C]/45 shadow-2xl cursor-pointer"
                    aria-label="Close Viewer"
                  >
                    <X className="w-4 h-4 text-[#D8B18C]" />
                    <span>Close</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prevPhoto();
                  }}
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-[210] w-11 h-11 rounded-full bg-[#101C3C]/85 hover:bg-[#51233F]/80 border border-[#D8B18C]/45 text-[#FFF4F7] flex items-center justify-center cursor-pointer shadow-lg"
                  aria-label="Previous Memory"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <motion.div
                  key={currentPhoto.id}
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.92, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-4xl max-h-[82vh] w-full flex flex-col items-center"
                >
                  <img
                    src={currentPhoto.url}
                    alt={currentPhoto.caption}
                    className="max-h-[72vh] w-auto max-w-full rounded-2xl object-contain"
                    style={{
                      filter:
                        'drop-shadow(0 20px 45px rgba(8, 14, 34, 0.9)) drop-shadow(0 0 24px rgba(216, 177, 140, 0.28))',
                    }}
                  />
                  <div className="mt-4 flex items-center justify-center gap-2">
                    <p className="font-handwriting text-2xl sm:text-3xl text-[#F5A6C8] text-center">
                      {currentPhoto.caption}
                    </p>
                    <Heart className="w-4 h-4 text-[#D8B18C] fill-[#E83E91]" />
                  </div>
                </motion.div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    nextPhoto();
                  }}
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-[210] w-11 h-11 rounded-full bg-[#101C3C]/85 hover:bg-[#51233F]/80 border border-[#D8B18C]/45 text-[#FFF4F7] flex items-center justify-center cursor-pointer shadow-lg"
                  aria-label="Next Memory"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};
