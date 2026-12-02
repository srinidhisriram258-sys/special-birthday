import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X, Sparkles, ArrowRight, Heart } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';
import type { GalleryPhoto } from '../config/birthday';

interface Screen6PhotoGalleryProps {
  onContinue: () => void;
}

export const Screen6PhotoGallery: React.FC<Screen6PhotoGalleryProps> = ({ onContinue }) => {
  const photos = birthdayConfig.gallery.photos;
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [viewedIndices, setViewedIndices] = useState<Set<number>>(() => new Set([0]));
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const selectIndex = useCallback((nextIdx: number) => {
    const normalized = ((nextIdx % photos.length) + photos.length) % photos.length;
    setCurrentIndex(normalized);
    setViewedIndices((prev) => {
      if (prev.has(normalized)) return prev;
      const copy = new Set(prev);
      copy.add(normalized);
      return copy;
    });
  }, [photos.length]);

  const nextPhoto = useCallback(() => {
    selectIndex(currentIndex + 1);
  }, [currentIndex, selectIndex]);

  const prevPhoto = useCallback(() => {
    selectIndex(currentIndex - 1);
  }, [currentIndex, selectIndex]);

  // Keyboard support: Escape closes viewer; ArrowLeft/ArrowRight navigates
  useEffect(() => {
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
  }, [nextPhoto, prevPhoto]);

  // Zero-rerender subtle mouse-follow 3D tilt on desktop museum stage
  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 768) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (stageRef.current) {
          stageRef.current.style.transform = `rotateX(${(-ny * 3.5).toFixed(2)}deg) rotateY(${(nx * 4.5).toFixed(2)}deg)`;
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [reducedMotion]);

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

  const currentPhoto: GalleryPhoto = photos[currentIndex];
  const prevIdx = (currentIndex - 1 + photos.length) % photos.length;
  const nextIdx = (currentIndex + 1) % photos.length;
  const farLeftIdx = (currentIndex - 2 + photos.length) % photos.length;
  const farRightIdx = (currentIndex + 2) % photos.length;

  const hasViewedAll = viewedIndices.size === photos.length || currentIndex === photos.length - 1;
  const memoryLabel = `MEMORY ${String(currentIndex + 1).padStart(2, '0')} / ${String(photos.length).padStart(2, '0')}`;

  return (
    <div
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-3 sm:px-6 py-10 text-center overflow-hidden"
      style={{ perspective: 1200 }}
    >
      {/* Light Sweep Keyframes */}
      <style>{`
        @keyframes museumLightSweep {
          0% { transform: translateX(-130%) skewX(-18deg); }
          55%, 100% { transform: translateX(230%) skewX(-18deg); }
        }
        .museum-light-sweep {
          animation: museumLightSweep 5.5s ease-in-out infinite;
        }
      `}</style>

      {/* Soft Overhead Museum Spotlights & Midnight Navy Atmosphere */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 50% 18%, rgba(216, 177, 140, 0.14) 0%, rgba(232, 62, 145, 0.08) 45%, transparent 80%)',
        }}
      />

      {/* Reflective CSS Floor Effect */}
      <div
        className="absolute bottom-0 inset-x-0 h-32 pointer-events-none"
        style={{
          background:
            'linear-gradient(to top, rgba(8, 14, 34, 0.85) 0%, rgba(216, 177, 140, 0.06) 45%, transparent 100%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: reducedMotion ? 0.2 : 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-5xl w-full flex flex-col items-center"
      >
        {/* Museum Header */}
        <div className="mb-2 inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#101C3C]/80 border border-[#D8B18C]/40 text-[11px] font-semibold tracking-[0.2em] text-[#D8B18C] uppercase">
          <Sparkles className="w-3.5 h-3.5 text-[#E83E91]" />
          <span>{memoryLabel}</span>
        </div>

        <h2 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-neon-pink font-normal mb-1">
          Our Little Universe ❤️
        </h2>

        <p className="text-xs sm:text-sm text-[#FFF4F7]/80 font-light mb-6 max-w-md">
          Every picture holds a thousand feelings.
        </p>

        {/* 3D MUSEUM STAGE */}
        <div
          ref={stageRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full flex items-center justify-center mb-5 transition-transform duration-200 ease-out"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Desktop Far-Left Floating 3D Frame */}
          <button
            type="button"
            onClick={() => selectIndex(farLeftIdx)}
            className="hidden lg:flex flex-col items-center p-2 rounded-2xl bg-[#101C3C]/55 border border-[#D8B18C]/25 opacity-45 hover:opacity-85 hover:-translate-y-2 transition-all duration-300 cursor-pointer mr-3 shrink-0"
            style={{ transform: 'translateZ(-90px) rotateY(22deg) scale(0.76)' }}
            aria-label={`View ${photos[farLeftIdx].caption}`}
          >
            <div className="w-28 h-36 rounded-xl overflow-hidden bg-[#080E22]/85 flex items-center justify-center">
              <img
                src={photos[farLeftIdx].url}
                alt={photos[farLeftIdx].caption}
                loading="lazy"
                className="w-full h-full object-contain"
              />
            </div>
          </button>

          {/* Desktop / Tablet Left Floating 3D Frame */}
          <button
            type="button"
            onClick={() => selectIndex(prevIdx)}
            className="hidden md:flex flex-col items-center p-2.5 rounded-2xl bg-[#101C3C]/65 border border-[#D8B18C]/35 opacity-70 hover:opacity-100 hover:-translate-y-2 hover:shadow-[0_0_24px_rgba(216,177,140,0.3)] transition-all duration-300 cursor-pointer mr-4 shrink-0"
            style={{ transform: 'translateZ(-40px) rotateY(15deg) scale(0.86)' }}
            aria-label={`View ${photos[prevIdx].caption}`}
          >
            <div className="w-32 h-42 rounded-xl overflow-hidden bg-[#080E22]/85 flex items-center justify-center">
              <img
                src={photos[prevIdx].url}
                alt={photos[prevIdx].caption}
                loading="lazy"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="mt-1.5 text-[10px] text-[#D8B18C]/85 tracking-wider">
              {String(prevIdx + 1).padStart(2, '0')}
            </span>
          </button>

          {/* CENTRAL HERO 3D PHOTO FRAME */}
          <div className="relative w-full max-w-[340px] sm:max-w-[390px] z-20">
            <div className="relative p-3.5 sm:p-4 pb-5 rounded-3xl glass-panel-glow border border-[#D8B18C]/50 shadow-[0_24px_60px_rgba(8,14,34,0.85),0_0_38px_rgba(232,62,145,0.2)] overflow-hidden">
              {/* Gentle Light Sweep across the Frame */}
              {!reducedMotion && (
                <div className="museum-light-sweep pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/15 to-transparent z-10" />
              )}

              {/* Photo Area — strictly object-contain, zero cropping or distortion */}
              <div
                className="relative w-full aspect-[4/3] sm:aspect-[3/4] max-h-[340px] rounded-2xl overflow-hidden bg-[#080E22]/90 border border-[#D8B18C]/25 group cursor-pointer flex items-center justify-center"
                onClick={() => setLightboxOpen(true)}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentPhoto.id}
                    src={currentPhoto.url}
                    alt={currentPhoto.caption}
                    initial={{
                      opacity: 0,
                      scale: reducedMotion ? 1 : 0.94,
                      rotateY: reducedMotion ? 0 : 12,
                    }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    exit={{
                      opacity: 0,
                      scale: reducedMotion ? 1 : 0.96,
                      rotateY: reducedMotion ? 0 : -12,
                    }}
                    transition={{ duration: reducedMotion ? 0.15 : 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </AnimatePresence>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxOpen(true);
                  }}
                  className="absolute top-2.5 right-2.5 p-2 rounded-full bg-[#080E22]/75 backdrop-blur-md text-[#FFF4F7] border border-[#D8B18C]/40 transition-all opacity-85 hover:opacity-100 cursor-pointer"
                  title="Inspect memory"
                  aria-label="Open large memory viewer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              {/* Caption + Small Rose-Gold Glowing Heart */}
              <div className="mt-3.5 flex items-center justify-between gap-2 px-1">
                <p className="font-handwriting text-xl sm:text-2xl text-[#FFF4F7] truncate">
                  {currentPhoto.caption}
                </p>
                <Heart
                  className="w-4 h-4 text-[#D8B18C] fill-[#E83E91] shrink-0"
                  style={{ filter: 'drop-shadow(0 0 8px rgba(216, 177, 140, 0.7))' }}
                />
              </div>
            </div>

            {/* Tap-friendly Previous / Next Buttons */}
            <button
              type="button"
              onClick={prevPhoto}
              className="absolute -left-2 sm:-left-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#101C3C]/90 backdrop-blur-md border border-[#D8B18C]/50 text-[#FFF4F7] flex items-center justify-center hover:bg-[#51233F]/80 transition-all shadow-lg cursor-pointer touch-manipulation"
              aria-label="Previous Memory"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={nextPhoto}
              className="absolute -right-2 sm:-right-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#101C3C]/90 backdrop-blur-md border border-[#D8B18C]/50 text-[#FFF4F7] flex items-center justify-center hover:bg-[#51233F]/80 transition-all shadow-lg cursor-pointer touch-manipulation"
              aria-label="Next Memory"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Desktop / Tablet Right Floating 3D Frame */}
          <button
            type="button"
            onClick={() => selectIndex(nextIdx)}
            className="hidden md:flex flex-col items-center p-2.5 rounded-2xl bg-[#101C3C]/65 border border-[#D8B18C]/35 opacity-70 hover:opacity-100 hover:-translate-y-2 hover:shadow-[0_0_24px_rgba(216,177,140,0.3)] transition-all duration-300 cursor-pointer ml-4 shrink-0"
            style={{ transform: 'translateZ(-40px) rotateY(-15deg) scale(0.86)' }}
            aria-label={`View ${photos[nextIdx].caption}`}
          >
            <div className="w-32 h-42 rounded-xl overflow-hidden bg-[#080E22]/85 flex items-center justify-center">
              <img
                src={photos[nextIdx].url}
                alt={photos[nextIdx].caption}
                loading="lazy"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="mt-1.5 text-[10px] text-[#D8B18C]/85 tracking-wider">
              {String(nextIdx + 1).padStart(2, '0')}
            </span>
          </button>

          {/* Desktop Far-Right Floating 3D Frame */}
          <button
            type="button"
            onClick={() => selectIndex(farRightIdx)}
            className="hidden lg:flex flex-col items-center p-2 rounded-2xl bg-[#101C3C]/55 border border-[#D8B18C]/25 opacity-45 hover:opacity-85 hover:-translate-y-2 transition-all duration-300 cursor-pointer ml-3 shrink-0"
            style={{ transform: 'translateZ(-90px) rotateY(-22deg) scale(0.76)' }}
            aria-label={`View ${photos[farRightIdx].caption}`}
          >
            <div className="w-28 h-36 rounded-xl overflow-hidden bg-[#080E22]/85 flex items-center justify-center">
              <img
                src={photos[farRightIdx].url}
                alt={photos[farRightIdx].caption}
                loading="lazy"
                className="w-full h-full object-contain"
              />
            </div>
          </button>
        </div>

        {/* 9 Museum Thumbnail / Dot Selectors */}
        <div className="flex justify-center items-center gap-2 mb-4 flex-wrap max-w-md">
          {photos.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => selectIndex(idx)}
              className={`transition-all duration-300 rounded-full cursor-pointer touch-manipulation ${
                idx === currentIndex
                  ? 'w-7 h-2.5 bg-[#E83E91] shadow-[0_0_12px_rgba(232,62,145,0.8)]'
                  : viewedIndices.has(idx)
                  ? 'w-2.5 h-2.5 bg-[#D8B18C]/75 hover:bg-[#D8B18C]'
                  : 'w-2.5 h-2.5 bg-white/30 hover:bg-white/55'
              }`}
              aria-label={`Select Memory ${idx + 1}`}
            />
          ))}
        </div>

        {/* Final Museum Emotional Message after viewing all 9 memories */}
        <AnimatePresence>
          {hasViewedAll && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 px-4 py-2 rounded-2xl bg-[#51233F]/55 border border-[#D8B18C]/45 font-handwriting text-lg sm:text-2xl text-[#FFF4F7] shadow-md max-w-lg"
            >
              Every picture is a memory. But my favourite memory is you. ❤️
            </motion.p>
          )}
        </AnimatePresence>

        {/* Continue to Screen 7 */}
        <motion.button
          type="button"
          onClick={onContinue}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full btn-neon-pink font-semibold text-xs sm:text-sm tracking-[0.15em] text-white shadow-xl cursor-pointer"
        >
          <span>OPEN YOUR SPECIAL GIFT 🎁</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </motion.div>

      {/* Large 3D Museum Viewer Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-[120] bg-[#080E22]/95 backdrop-blur-xl flex flex-col items-center justify-center p-4"
          >
            <div
              className="absolute top-4 inset-x-4 flex items-center justify-between z-[130]"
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
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-[130] w-11 h-11 rounded-full bg-[#101C3C]/85 hover:bg-[#51233F]/80 border border-[#D8B18C]/45 text-[#FFF4F7] flex items-center justify-center cursor-pointer shadow-lg"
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
              className="relative max-w-3xl max-h-[82vh] w-full flex flex-col items-center"
            >
              <img
                src={currentPhoto.url}
                alt={currentPhoto.caption}
                className="max-h-[70vh] w-auto max-w-full rounded-2xl object-contain border border-[#D8B18C]/40 shadow-2xl"
              />
              <p className="font-handwriting text-2xl sm:text-3xl text-[#F5A6C8] mt-4 text-center">
                {currentPhoto.caption}
              </p>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-[130] w-11 h-11 rounded-full bg-[#101C3C]/85 hover:bg-[#51233F]/80 border border-[#D8B18C]/45 text-[#FFF4F7] flex items-center justify-center cursor-pointer shadow-lg"
              aria-label="Next Memory"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
