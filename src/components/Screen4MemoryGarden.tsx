import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, ArrowRight, LockKeyholeOpen } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';
import { FloatingButterflies, ButterflySvg } from './FloatingButterflies';
import type { ButterflyItem } from './FloatingButterflies';
import { fireSparkleBurst, fireHeartConfetti } from '../utils/confetti';
import { WhiteRabbit3D } from './WhiteRabbit3D';
import { MemoriesGallery } from './MemoriesGallery';

interface Screen4MemoryGardenProps {
  onContinue: () => void;
}

export const Screen4MemoryGarden: React.FC<Screen4MemoryGardenProps> = ({ onContinue }) => {
  // 5 butterflies placed around the screen
  const [butterflies, setButterflies] = useState<ButterflyItem[]>([
    { id: 1, initialX: 18, initialY: 28, scale: 1, unlocked: false, color: '#ff2a8d' },
    { id: 2, initialX: 82, initialY: 32, scale: 1.1, unlocked: false, color: '#f72585' },
    { id: 3, initialX: 15, initialY: 72, scale: 0.95, unlocked: false, color: '#c77dff' },
    { id: 4, initialX: 85, initialY: 68, scale: 1.05, unlocked: false, color: '#ff70a6' },
    { id: 5, initialX: 50, initialY: 15, scale: 1.15, unlocked: false, color: '#ffd700' },
  ]);

  const [unlockedIds, setUnlockedIds] = useState<number[]>([]);
  const [isGalleryOpen, setIsGalleryOpen] = useState<boolean>(false);

  const handleCatchButterfly = (id: number) => {
    if (unlockedIds.includes(id)) return;

    fireSparkleBurst(0.5, 0.4);

    const nextUnlocked = [...unlockedIds, id];
    setUnlockedIds(nextUnlocked);

    setButterflies((prev) =>
      prev.map((b) => (b.id === id ? { ...b, unlocked: true } : b))
    );

    if (nextUnlocked.length === birthdayConfig.memoryGarden.messages.length) {
      setTimeout(() => fireHeartConfetti(), 400);
    }
  };

  const handleCatchNextAny = () => {
    const nextButterfly = butterflies.find((b) => !unlockedIds.includes(b.id));
    if (nextButterfly) {
      handleCatchButterfly(nextButterfly.id);
    }
  };

  const isAllUnlocked = unlockedIds.length >= birthdayConfig.memoryGarden.messages.length;

  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 py-12 text-center overflow-hidden">
      {/* Interactive 3D Butterflies Fluttering Across Screen */}
      <FloatingButterflies
        butterflies={butterflies}
        onCatch={handleCatchButterfly}
        interactive={true}
      />

      {/* Bunny Garden Accents: Soft Flowers, Paw Prints & Gentle 3D White Rabbit */}
      <div className="fixed inset-x-0 bottom-2 sm:bottom-4 pointer-events-none z-[15] flex items-end justify-between px-4 sm:px-10">
        {/* Soft Flowers & Paw Prints on Left */}
        <div className="hidden sm:flex items-center gap-2 text-lg opacity-75 select-none">
          <span className="animate-pulse">🌸</span>
          <span className="text-xs text-pink-200/70">🐾</span>
          <span className="animate-pulse [animation-delay:600ms]">🌷</span>
          <span className="text-sm text-pink-400">💖</span>
        </div>

        {/* Gentle Moving 3D White Rabbit in the Garden */}
        <motion.div
          animate={{ x: [-18, 18, -18], y: [0, -6, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-auto mx-auto sm:mx-0"
        >
          <WhiteRabbit3D size={96} />
        </motion.div>

        {/* Soft Flowers & Glowing Hearts on Right */}
        <div className="hidden sm:flex items-center gap-2 text-lg opacity-75 select-none">
          <span className="text-sm text-pink-400">💖</span>
          <span className="animate-pulse [animation-delay:400ms]">🌺</span>
          <span className="text-xs text-pink-200/70">🐾</span>
          <span className="animate-pulse">🌸</span>
        </div>
      </div>

      {/* Main Glassmorphic Container matching Reference Video */}
      <motion.div
        initial={{ opacity: 0, y: 25, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -25, scale: 0.96 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 max-w-xl w-full p-5 sm:p-8 rounded-3xl glass-panel-glow border border-pink-500/35 shadow-[0_0_70px_rgba(255,42,141,0.25)] flex flex-col items-center"
      >
        {/* Title & Butterfly Badge from video */}
        <div className="flex items-center gap-3 mb-1">
          <h2 className="font-cursive text-3xl sm:text-5xl text-neon-pink font-normal">
            {birthdayConfig.memoryGarden.title}
          </h2>
          <motion.div
            animate={{ rotate: [-8, 8, -8], scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ButterflySvg color="#ff2a8d" size={32} />
          </motion.div>
        </div>

        {/* Counter Pill matching video: "X / 5 memories unlocked" */}
        <div className="mb-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/15 border border-pink-500/30 text-xs font-medium text-pink-200">
          <Sparkles className="w-3 h-3 text-pink-400" />
          <span>
            {unlockedIds.length} / {birthdayConfig.memoryGarden.messages.length} memories unlocked
          </span>
        </div>

        {/* Catch prompt hint */}
        {!isAllUnlocked && (
          <p className="text-xs sm:text-sm text-pink-100/70 mb-4 font-light max-w-md">
            {birthdayConfig.memoryGarden.instructionText}
          </p>
        )}

        {/* Unlocked Memory Cards Container with sleek scrollable area */}
        <div className="w-full mb-5 min-h-[120px] max-h-[220px] sm:max-h-[260px] overflow-y-auto pr-1 flex flex-col gap-2.5">
          {unlockedIds.length === 0 ? (
            <div className="p-6 rounded-2xl bg-black/30 border border-white/10 text-white/50 text-xs sm:text-sm italic flex items-center justify-center min-h-[120px]">
              Tap any flying butterfly or the catch button below to reveal a memory...
            </div>
          ) : (
            <AnimatePresence>
              {unlockedIds.map((id) => {
                const msg = birthdayConfig.memoryGarden.messages.find((m) => m.id === id);
                if (!msg) return null;

                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="p-3 sm:p-3.5 rounded-2xl bg-white/5 backdrop-blur-md border border-pink-500/25 text-left flex items-start gap-2.5 shadow-sm"
                  >
                    <span className="text-lg sm:text-xl select-none pt-0.5">{msg.emoji}</span>
                    <p className="text-xs sm:text-sm text-pink-50/90 font-light leading-relaxed">
                      "{msg.text}"
                    </p>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          )}
        </div>

        {/* Actions & Secret Memories Vault (only revealed after all 5 butterflies are caught) */}
        <div className="flex flex-col items-center gap-3 w-full">
          {!isAllUnlocked && (
            <button
              onClick={handleCatchNextAny}
              className="text-xs px-5 py-2.5 rounded-full bg-[#101C3C]/70 hover:bg-[#51233F]/80 text-[#FFF4F7] border border-[#D8B18C]/40 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E83E91]" />
              <span>Catch Butterfly ({unlockedIds.length + 1})</span>
            </button>
          )}

          {isAllUnlocked && (
            <>
              {/* Secret Memories Vault */}
              <motion.button
                type="button"
                onClick={() => {
                  fireSparkleBurst(0.5, 0.45);
                  setIsGalleryOpen(true);
                }}
                initial={{ opacity: 0, y: 12, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="w-full max-w-sm p-4 rounded-2xl bg-gradient-to-br from-[#51233F]/75 via-[#101C3C]/75 to-[#080E22]/85 border border-[#D8B18C]/55 shadow-[0_12px_35px_rgba(8,14,34,0.65),0_0_25px_rgba(216,177,140,0.22)] flex items-center gap-3.5 text-left cursor-pointer group"
              >
                <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-[#D8B18C]/30 to-[#E83E91]/25 border border-[#D8B18C]/60 flex items-center justify-center shrink-0 group-hover:rotate-6 transition-transform">
                  <LockKeyholeOpen className="w-5 h-5 text-[#D8B18C]" />
                  <span className="absolute -bottom-1 -right-1 text-sm" aria-hidden="true">
                    🧸
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-serif-title text-sm sm:text-base font-semibold text-[#FFF4F7] truncate">
                    A Little Box Full of Memories ❤️
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#D8B18C]/90 font-light">
                    Some moments deserve to be opened slowly...
                  </p>
                </div>
              </motion.button>

              <motion.button
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  fireHeartConfetti();
                  onContinue();
                }}
                className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full btn-neon-pink font-semibold text-xs sm:text-sm tracking-[0.15em] text-white shadow-xl"
              >
                <Heart className="w-4 h-4 text-white fill-white" />
                <span>{birthdayConfig.memoryGarden.unlockedButtonText}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </>
          )}
        </div>
      </motion.div>

      {/* Expandable Dhanushri Memories Gallery Overlay */}
      <MemoriesGallery isOpen={isGalleryOpen} onClose={() => setIsGalleryOpen(false)} />
    </div>
  );
};
