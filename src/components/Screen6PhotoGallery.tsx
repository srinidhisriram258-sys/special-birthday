import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Sparkles, ArrowRight, Heart } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';
import type { GalleryPhoto } from '../config/birthday';
import { LotusBloom } from './LotusBloom';

interface Screen6PhotoGalleryProps {
  onContinue: () => void;
}

export const Screen6PhotoGallery: React.FC<Screen6PhotoGalleryProps> = ({ onContinue }) => {
  const photos = birthdayConfig.gallery.photos;
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [viewedIndices, setViewedIndices] = useState<Set<number>>(() => new Set([0]));
  const [bloomReady, setBloomReady] = useState<boolean>(false);
  const [skipBloom, setSkipBloom] = useState<boolean>(false);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [showSelectHeart, setShowSelectHeart] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const heartTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => {
      mq.removeEventListener('change', onChange);
      if (heartTimerRef.current) clearTimeout(heartTimerRef.current);
    };
  }, []);

  const triggerHeartHint = () => {
    setShowSelectHeart(true);
    if (heartTimerRef.current) clearTimeout(heartTimerRef.current);
    heartTimerRef.current = window.setTimeout(() => setShowSelectHeart(false), 1100);
  };

  const selectIndex = useCallback(
    (nextIdx: number) => {
      const normalized = ((nextIdx % photos.length) + photos.length) % photos.length;
      setCurrentIndex(normalized);
      triggerHeartHint();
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
    selectIndex(currentIndex + 1);
  }, [currentIndex, selectIndex]);

  const prevPhoto = useCallback(() => {
    selectIndex(currentIndex - 1);
  }, [currentIndex, selectIndex]);

  // Keyboard navigation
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

  // Zero-rerender desktop mouse-follow parallax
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
          stageRef.current.style.transform = `rotateX(${(-ny * 2.5).toFixed(2)}deg) rotateY(${(nx * 3.5).toFixed(2)}deg)`;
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
  const hasViewedAll = viewedIndices.size === photos.length;
  const memoryLabel = `MEMORY ${String(currentIndex + 1).padStart(2, '0')} / ${String(photos.length).padStart(2, '0')}`;

  return (
    <div
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-3 sm:px-6 py-8 text-center overflow-hidden"
      style={{ perspective: 1200 }}
    >
      {/* Subtle Light Sweep Keyframe */}
      <style>{`
        @keyframes floatingPhotoSweep {
          0% { transform: translateX(-140%) skewX(-18deg); }
          50%, 100% { transform: translateX(240%) skewX(-18deg); }
        }
        .photo-light-sweep {
          animation: floatingPhotoSweep 5.5s ease-in-out infinite;
        }
      `}</style>

      {/* Atmospheric Midnight Navy & Rose-Gold Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 45%, rgba(216, 177, 140, 0.12) 0%, rgba(232, 62, 145, 0.08) 45%, rgba(8, 14, 34, 0.62) 85%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -18 }}
        transition={{ duration: reducedMotion ? 0.2 : 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-5xl w-full flex flex-col items-center"
      >
        {/* Top Header + Skip Bloom Option */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-1.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#101C3C]/75 border border-[#D8B18C]/40 text-[11px] font-semibold tracking-[0.2em] text-[#D8B18C] uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#E83E91]" />
            <span>{memoryLabel}</span>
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

        <h2 className="font-cursive text-4xl sm:text-5xl text-neon-pink font-normal mb-0.5">
          Lotus Memory Garden ❤️
        </h2>
        <p className="text-xs sm:text-sm text-[#FFF4F7]/80 font-light mb-3 max-w-md">
          {birthdayConfig.gallery.subtitle}
        </p>

        {/* CENTERPIECE STAGE: Borderless Memories Floating Over the Wide-Open Blooming Lotus */}
        <div
          ref={stageRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full flex flex-col items-center justify-center transition-transform duration-200 ease-out"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Floating Memories Row */}
          <div className="relative w-full flex items-center justify-center z-20 min-h-[270px] sm:min-h-[340px]">
            {/* Left Floating Borderless Memory Preview (Desktop/Tablet) */}
            {bloomReady && (
              <motion.button
                type="button"
                onClick={() => selectIndex(prevIdx)}
                initial={{ opacity: 0, x: 40, scale: 0.7 }}
                animate={{ opacity: 0.75, x: 0, scale: 0.88 }}
                whileHover={{ opacity: 1, y: -8, scale: 0.95 }}
                className="hidden md:flex flex-col items-center cursor-pointer mr-6 shrink-0 focus:outline-none"
                style={{ transform: 'translateZ(-40px) rotateY(12deg)' }}
                aria-label={`Select ${photos[prevIdx].caption}`}
              >
                <img
                  src={photos[prevIdx].url}
                  alt={photos[prevIdx].caption}
                  loading="lazy"
                  className="w-28 lg:w-36 h-36 lg:h-44 object-contain rounded-xl drop-shadow-[0_14px_26px_rgba(8,14,34,0.85)]"
                />
                <span className="mt-1.5 text-[10px] text-[#D8B18C]/85 tracking-widest uppercase">
                  {String(prevIdx + 1).padStart(2, '0')}
                </span>
              </motion.button>
            )}

            {/* CENTRAL BORDERLESS EMERGING PHOTOGRAPH */}
            <motion.div
              initial={{ opacity: 0, y: reducedMotion ? 0 : 85, scale: reducedMotion ? 1 : 0.58 }}
              animate={
                bloomReady
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 85, scale: 0.58 }
              }
              transition={{ duration: reducedMotion ? 0.2 : 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col items-center justify-center z-30 max-w-[82vw] sm:max-w-[380px]"
            >
              <motion.div
                animate={reducedMotion ? undefined : { y: [-5, 5, -5] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
                onClick={() => setLightboxOpen(true)}
                className="relative group cursor-pointer flex items-center justify-center"
              >
                {/* Delicate Golden Corner Hairline Accents (no heavy rectangular box) */}
                <span className="pointer-events-none absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-[#D8B18C]/75 rounded-tl-md" />
                <span className="pointer-events-none absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-[#D8B18C]/75 rounded-tr-md" />
                <span className="pointer-events-none absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-[#D8B18C]/75 rounded-bl-md" />
                <span className="pointer-events-none absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-[#D8B18C]/75 rounded-br-md" />

                {/* Brief Glowing Rose-Gold Heart on Selection */}
                <AnimatePresence>
                  {showSelectHeart && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.6, y: 8 }}
                      animate={{ opacity: 1, scale: 1.15, y: -12 }}
                      exit={{ opacity: 0, y: -26 }}
                      transition={{ duration: 0.8 }}
                      className="absolute -top-4 right-2 z-30 pointer-events-none"
                    >
                      <Heart className="w-5 h-5 text-[#D8B18C] fill-[#E83E91] drop-shadow-[0_0_10px_rgba(232,62,145,0.85)]" />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="relative overflow-hidden rounded-2xl">
                  {!reducedMotion && (
                    <div className="photo-light-sweep pointer-events-none absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-white/20 to-transparent z-10" />
                  )}

                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentPhoto.id}
                      src={currentPhoto.url}
                      alt={currentPhoto.caption}
                      initial={{
                        opacity: 0,
                        scale: reducedMotion ? 1 : 0.92,
                        rotateY: reducedMotion ? 0 : 10,
                      }}
                      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                      exit={{
                        opacity: 0,
                        scale: reducedMotion ? 1 : 0.95,
                        rotateY: reducedMotion ? 0 : -10,
                      }}
                      transition={{ duration: reducedMotion ? 0.15 : 0.45 }}
                      className="max-h-[42vh] sm:max-h-[46vh] w-auto max-w-full object-contain rounded-2xl"
                      style={{
                        filter:
                          'drop-shadow(0 18px 36px rgba(8, 14, 34, 0.85)) drop-shadow(0 0 22px rgba(245, 166, 200, 0.25))',
                      }}
                      loading="lazy"
                    />
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Floating Caption Directly Below Photo */}
              <div className="mt-3 flex items-center justify-center gap-2 px-3 py-1 rounded-full bg-[#080E22]/55 backdrop-blur-sm border border-[#D8B18C]/25">
                <p className="font-handwriting text-xl sm:text-2xl text-[#FFF4F7]">
                  {currentPhoto.caption}
                </p>
                <Heart className="w-3.5 h-3.5 text-[#D8B18C] fill-[#E83E91] shrink-0" />
              </div>
            </motion.div>

            {/* Right Floating Borderless Memory Preview (Desktop/Tablet) */}
            {bloomReady && (
              <motion.button
                type="button"
                onClick={() => selectIndex(nextIdx)}
                initial={{ opacity: 0, x: -40, scale: 0.7 }}
                animate={{ opacity: 0.75, x: 0, scale: 0.88 }}
                whileHover={{ opacity: 1, y: -8, scale: 0.95 }}
                className="hidden md:flex flex-col items-center cursor-pointer ml-6 shrink-0 focus:outline-none"
                style={{ transform: 'translateZ(-40px) rotateY(-12deg)' }}
                aria-label={`Select ${photos[nextIdx].caption}`}
              >
                <img
                  src={photos[nextIdx].url}
                  alt={photos[nextIdx].caption}
                  loading="lazy"
                  className="w-28 lg:w-36 h-36 lg:h-44 object-contain rounded-xl drop-shadow-[0_14px_26px_rgba(8,14,34,0.85)]"
                />
                <span className="mt-1.5 text-[10px] text-[#D8B18C]/85 tracking-widest uppercase">
                  {String(nextIdx + 1).padStart(2, '0')}
                </span>
              </motion.button>
            )}
          </div>

          {/* LARGE WIDE-OPEN BLOOMING LOTUS (Centerpiece Base) */}
          <div className="-mt-12 sm:-mt-16 z-10 flex justify-center w-full pointer-events-none">
            <LotusBloom skipBloom={skipBloom} onBloomReady={() => setBloomReady(true)} />
          </div>
        </div>

        {/* Tap-Friendly Previous / Dots / Next Controls */}
        <div className="mt-2 mb-4 flex items-center justify-center gap-3 flex-wrap">
          <button
            type="button"
            onClick={prevPhoto}
            className="w-11 h-11 rounded-full bg-[#101C3C]/85 border border-[#D8B18C]/50 text-[#FFF4F7] flex items-center justify-center hover:bg-[#51233F]/80 transition-all shadow-lg cursor-pointer touch-manipulation"
            aria-label="Previous Memory"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex justify-center items-center gap-2 px-2">
            {photos.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => selectIndex(idx)}
                className={`transition-all duration-300 rounded-full cursor-pointer touch-manipulation ${
                  idx === currentIndex
                    ? 'w-7 h-2.5 bg-[#E83E91] shadow-[0_0_12px_rgba(232,62,145,0.8)]'
                    : viewedIndices.has(idx)
                    ? 'w-2.5 h-2.5 bg-[#D8B18C]/80 hover:bg-[#D8B18C]'
                    : 'w-2.5 h-2.5 bg-white/30 hover:bg-white/55'
                }`}
                aria-label={`Select Memory ${idx + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={nextPhoto}
            className="w-11 h-11 rounded-full bg-[#101C3C]/85 border border-[#D8B18C]/50 text-[#FFF4F7] flex items-center justify-center hover:bg-[#51233F]/80 transition-all shadow-lg cursor-pointer touch-manipulation"
            aria-label="Next Memory"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Final Messages after exploring all 9 memories */}
        <AnimatePresence>
          {hasViewedAll && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 px-5 py-3 rounded-2xl bg-[#51233F]/60 border border-[#D8B18C]/50 shadow-lg max-w-xl space-y-1"
            >
              <p className="font-handwriting text-xl sm:text-2xl text-[#FFF4F7]">
                Every petal holds a memory. Every memory reminds me of you. ❤️
              </p>
              <p className="text-xs sm:text-sm text-[#D8B18C] font-light">
                My favourite flower is beautiful, but my favourite memory will always be you, Dhanushri. ❤️
              </p>
            </motion.div>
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

      {/* Borderless Full-Screen Photo Viewer */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-[120] bg-[#080E22]/94 backdrop-blur-xl flex flex-col items-center justify-center p-4"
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
