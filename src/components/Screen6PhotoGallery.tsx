import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X, Sparkles, ArrowRight } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';
import type { GalleryPhoto } from '../config/birthday';

interface Screen6PhotoGalleryProps {
  onContinue: () => void;
}

export const Screen6PhotoGallery: React.FC<Screen6PhotoGalleryProps> = ({ onContinue }) => {
  const photos = birthdayConfig.gallery.photos;
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const nextPhoto = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  }, [photos.length]);

  const prevPhoto = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length]);

  // Keyboard support: Escape closes lightbox; ArrowLeft/ArrowRight navigates carousel
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxPhoto(null);
      } else if (e.key === 'ArrowRight') {
        nextPhoto();
      } else if (e.key === 'ArrowLeft') {
        prevPhoto();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextPhoto, prevPhoto]);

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

  const currentPhoto = photos[currentIndex];

  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 py-12 text-center overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full bg-pink-600/10 blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-2xl w-full flex flex-col items-center"
      >
        {/* Header */}
        <div className="mb-2 inline-flex items-center gap-2 px-4 py-1 rounded-full bg-pink-500/15 border border-pink-500/30 text-xs font-semibold tracking-[0.2em] text-pink-300">
          <Sparkles className="w-3.5 h-3.5 text-pink-400" />
          <span>GALLERY OF MEMORIES</span>
        </div>

        <h2 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
          {birthdayConfig.gallery.title}
        </h2>

        <p className="text-xs sm:text-sm text-pink-100/70 font-light mb-6 max-w-md">
          {birthdayConfig.gallery.subtitle}
        </p>

        {/* Polaroid Card & Carousel Display */}
        <div
          className="relative w-full max-w-md mx-auto mb-6"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="relative p-4 sm:p-5 pb-6 rounded-3xl glass-panel-glow border border-pink-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_40px_rgba(232,62,145,0.18)]">
            {/* Main Photo Area — preserves original aspect ratio with object-contain */}
            <div
              className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#080E22]/85 border border-white/10 group cursor-pointer flex items-center justify-center"
              onClick={() => setLightboxPhoto(currentPhoto)}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentPhoto.id}
                  src={currentPhoto.url}
                  alt={currentPhoto.caption}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.45 }}
                  className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </AnimatePresence>

              {/* Expand pill badge */}
              <button
                type="button"
                className="absolute top-3 right-3 p-2 rounded-full bg-black/60 backdrop-blur-md text-white/80 hover:text-white border border-white/20 transition-all opacity-0 group-hover:opacity-100"
                title="Expand photo"
                aria-label="Expand photo"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              {/* Counter pill */}
              <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] text-pink-200 border border-white/15">
                {currentIndex + 1} / {photos.length}
              </div>
            </div>

            {/* Polaroid Handwritten Caption */}
            <div className="mt-4 text-center">
              <p className="font-handwriting text-xl sm:text-2xl text-pink-100 min-h-[32px]">
                {currentPhoto.caption}
              </p>
            </div>

            {/* Navigation buttons */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevPhoto();
              }}
              className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#101C3C]/85 backdrop-blur-md border border-[#D8B18C]/45 text-white flex items-center justify-center hover:bg-pink-600/40 transition-all shadow-lg cursor-pointer"
              aria-label="Previous Photo"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#101C3C]/85 backdrop-blur-md border border-[#D8B18C]/45 text-white flex items-center justify-center hover:bg-pink-600/40 transition-all shadow-lg cursor-pointer"
              aria-label="Next Photo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* 9 Navigation Dots Indicator */}
          <div className="flex justify-center items-center gap-1.5 mt-4 flex-wrap">
            {photos.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  idx === currentIndex
                    ? 'w-6 h-2 bg-pink-500 shadow-[0_0_10px_rgba(232,62,145,0.8)]'
                    : 'w-2 h-2 bg-white/30 hover:bg-white/55'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Continue Button */}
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

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center p-4 cursor-zoom-out"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxPhoto(null);
              }}
              className="absolute top-5 left-5 sm:left-8 z-[110] flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-semibold tracking-wider uppercase transition-all border border-white/25 shadow-2xl cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-4 h-4" />
              <span>Close</span>
            </button>

            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl max-h-[80vh] w-full flex flex-col items-center cursor-default"
            >
              <img
                src={lightboxPhoto.url}
                alt={lightboxPhoto.caption}
                className="max-h-[70vh] w-auto max-w-full rounded-2xl object-contain border border-pink-500/30 shadow-2xl"
              />
              <p className="font-handwriting text-2xl text-pink-200 mt-4 text-center">
                {lightboxPhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
