import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X, Upload, Sparkles, ArrowRight } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';
import type { GalleryPhoto } from '../config/birthday';
import { fireSparkleBurst } from '../utils/confetti';

interface Screen6PhotoGalleryProps {
  onContinue: () => void;
}

export const Screen6PhotoGallery: React.FC<Screen6PhotoGalleryProps> = ({ onContinue }) => {
  const [photos, setPhotos] = useState<GalleryPhoto[]>(birthdayConfig.gallery.photos);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxPhoto(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const nextPhoto = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleCustomPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newPhotos: GalleryPhoto[] = Array.from(files).map((file, idx) => ({
      id: `custom-${Date.now()}-${idx}`,
      url: URL.createObjectURL(file),
      caption: file.name.replace(/\.[^/.]+$/, ''),
      date: 'Special Memory',
      location: 'Precious Moment',
    }));

    setPhotos((prev) => [...newPhotos, ...prev]);
    setCurrentIndex(0);
    fireSparkleBurst(0.5, 0.4);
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
        <div className="relative w-full max-w-md mx-auto mb-6">
          <div className="relative p-4 sm:p-5 pb-6 rounded-3xl bg-white/10 backdrop-blur-2xl border border-pink-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_40px_rgba(255,42,141,0.2)]">
            {/* Main Photo Area */}
            <div
              className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-black/60 border border-white/10 group cursor-pointer"
              onClick={() => setLightboxPhoto(currentPhoto)}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentPhoto.id}
                  src={currentPhoto.url}
                  alt={currentPhoto.caption}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </AnimatePresence>

              {/* Expand pill badge */}
              <button
                className="absolute top-3 right-3 p-2 rounded-full bg-black/60 backdrop-blur-md text-white/80 hover:text-white border border-white/20 transition-all opacity-0 group-hover:opacity-100"
                title="Expand photo"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              {/* Date & location pill */}
              <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] text-pink-200 border border-white/15">
                {currentPhoto.date || 'Memory'} • {currentPhoto.location || 'Special Moment'}
              </div>
            </div>

            {/* Polaroid Handwritten Caption */}
            <div className="mt-4 text-center">
              <p className="font-handwriting text-xl sm:text-2xl text-pink-100 min-h-[32px]">
                "{currentPhoto.caption}"
              </p>
            </div>

            {/* Navigation buttons */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevPhoto();
              }}
              className="absolute -left-4 sm:-left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-pink-500/40 text-white flex items-center justify-center hover:bg-pink-600/40 transition-all shadow-lg"
              aria-label="Previous Photo"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              className="absolute -right-4 sm:-right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-pink-500/40 text-white flex items-center justify-center hover:bg-pink-600/40 transition-all shadow-lg"
              aria-label="Next Photo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center items-center gap-1.5 mt-3">
            {photos.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => setCurrentIndex(idx)}
                className={`transition-all duration-300 rounded-full ${
                  idx === currentIndex
                    ? 'w-6 h-1.5 bg-pink-500 shadow-[0_0_10px_rgba(255,42,141,0.8)]'
                    : 'w-1.5 h-1.5 bg-white/30 hover:bg-white/50'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Gallery Controls & Upload button */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-pink-200 border border-white/20 text-xs font-medium transition-all"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Add Your Photos (+{photos.length})</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleCustomPhotoUpload}
            className="hidden"
          />
        </div>

        {/* Continue Button */}
        <motion.button
          onClick={onContinue}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full btn-neon-pink font-semibold text-xs sm:text-sm tracking-[0.15em] text-white shadow-xl"
        >
          <span>OPEN YOUR SPECIAL GIFT 🎁</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </motion.div>

      {/* Lightbox Modal with dedicated z-[100] and non-colliding controls */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center p-4 cursor-zoom-out"
          >
            {/* Safe Top Close Button (top-left so it NEVER collides with music player on top-right) */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxPhoto(null);
              }}
              className="absolute top-5 left-5 sm:left-8 z-[110] flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-semibold tracking-wider uppercase transition-all border border-white/25 shadow-2xl"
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
                "{lightboxPhoto.caption}"
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
