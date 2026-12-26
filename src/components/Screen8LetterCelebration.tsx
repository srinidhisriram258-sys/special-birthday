import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, RotateCcw, FastForward, Crown } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';
import { FireworksCanvas } from './FireworksCanvas';
import { fireGrandCelebration, fireHeartConfetti } from '../utils/confetti';
import { ButterflySvg } from './FloatingButterflies';

const HIGHLIGHT_PHRASES = [
  'August 4, 2024',
  'tuition-la',
  "God's Gift",
  'Rani maadhiri',
  'my Hassini',
];

function renderHighlightedParagraph(text: string): React.ReactNode {
  const pattern = new RegExp(`(${HIGHLIGHT_PHRASES.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  const parts = text.split(pattern);
  return parts.map((part, i) =>
    HIGHLIGHT_PHRASES.includes(part) ? (
      <span key={i} className="text-[#E8C98B] font-semibold">
        {part}
      </span>
    ) : (
      part
    )
  );
}

interface Screen8LetterCelebrationProps {
  onReplay: () => void;
}

export const Screen8LetterCelebration: React.FC<Screen8LetterCelebrationProps> = ({ onReplay }) => {
  // Mode: 'jar' (Tap jar to open) | 'letter' (Reading letter) | 'grand_finale' (Celebration & Replay)
  const [mode, setMode] = useState<'jar' | 'letter' | 'grand_finale'>('jar');
  const [displayedTextLength, setDisplayedTextLength] = useState<number>(0);
  const [isTypingDone, setIsTypingDone] = useState<boolean>(false);

  const fullLetterText = birthdayConfig.letter.paragraphs.join('\n\n');

  // Typewriter effect
  useEffect(() => {
    if (mode !== 'letter' || isTypingDone) return;

    if (displayedTextLength < fullLetterText.length) {
      const timer = setTimeout(() => {
        setDisplayedTextLength((prev) => prev + 2);
      }, 25);
      return () => clearTimeout(timer);
    } else {
      setIsTypingDone(true);
    }
  }, [mode, displayedTextLength, fullLetterText.length, isTypingDone]);

  const handleOpenJar = () => {
    setMode('letter');
    fireHeartConfetti();
  };

  const handleSkipTyping = () => {
    setDisplayedTextLength(fullLetterText.length);
    setIsTypingDone(true);
  };

  const handleProceedToGrandFinale = () => {
    setMode('grand_finale');
    fireGrandCelebration();
  };

  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 py-12 text-center overflow-hidden">
      {/* Active Fireworks Simulation on Finale */}
      {mode === 'grand_finale' && <FireworksCanvas active={true} />}

      {/* STEP 8A: The Magical Jar matching Reference Video */}
      {mode === 'jar' && (
        <motion.div
          key="jar-phase"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="relative z-10 max-w-md w-full p-6 sm:p-9 rounded-3xl glass-panel-glow border border-pink-500/35 shadow-[0_0_80px_rgba(255,42,141,0.3)] flex flex-col items-center"
        >
          <h2 className="font-cursive text-4xl sm:text-5xl text-neon-pink mb-4 font-normal">
            {birthdayConfig.letter.jarTitle}
          </h2>

          {/* Interactive Magical Glass Jar */}
          <motion.div
            onClick={handleOpenJar}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="cursor-pointer group relative my-4 flex flex-col items-center justify-center p-4"
          >
            {/* Glowing Aura */}
            <div className="absolute inset-0 rounded-full bg-pink-500/20 blur-xl group-hover:bg-pink-500/40 transition-colors" />

            {/* Jar Silhouette */}
            <div className="relative w-28 sm:w-32 h-40 sm:h-44 rounded-3xl bg-white/10 backdrop-blur-md border-2 border-pink-300/40 shadow-[0_0_30px_rgba(255,42,141,0.4)] flex flex-col items-center justify-center overflow-hidden">
              {/* Jar Lid */}
              <div className="absolute top-0 inset-x-2 h-4 rounded-b-lg bg-pink-400/50 border-b border-pink-200/50" />

              {/* Envelope inside jar */}
              <motion.div
                animate={{ y: [-3, 3, -3] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-16 h-22 rounded-lg bg-amber-50 shadow-md border border-amber-200 flex flex-col items-center justify-center p-2"
              >
                <div className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center mb-1">
                  <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                </div>
                <div className="w-10 h-0.5 bg-amber-300/60 rounded mb-1" />
                <div className="w-8 h-0.5 bg-amber-300/60 rounded" />
              </motion.div>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-pink-200 font-light flex items-center gap-1.5 animate-pulse">
              <span>{birthdayConfig.letter.jarPrompt}</span>
            </p>
          </motion.div>
        </motion.div>
      )}

      {/* STEP 8B: Royal Handwritten Love Journey Letter */}
      {mode === 'letter' && (
        <motion.div
          key="letter-phase"
          initial={{ opacity: 0, y: 28, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -24, scale: 0.95 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-2xl w-full p-5 sm:p-8 rounded-3xl glass-panel-glow border-2 border-[#D4AF70]/55 shadow-[0_28px_90px_rgba(0,0,0,0.85),0_0_55px_rgba(212,175,112,0.22)] flex flex-col text-left overflow-hidden"
        >
          {/* Subtle Floating Gold Sparkles & Hearts inside Letter */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            <span className="absolute top-3 right-12 text-xs text-[#E8C98B]/60 animate-pulse">✦</span>
            <span className="absolute bottom-14 right-6 text-xs text-[#E8A2B8]/60 animate-pulse">💛</span>
            <span className="absolute bottom-4 left-6 text-xs text-[#C8CDD5]/50 animate-pulse">✧</span>
          </div>

          {/* Header row with SKIP pill button */}
          <div className="relative z-10 flex items-center justify-between gap-2 pb-3 border-b border-[#D4AF70]/35 mb-4">
            <span className="font-serif-title text-xl sm:text-2xl text-[#E8C98B] font-bold tracking-wide drop-shadow-[0_0_12px_rgba(212,175,112,0.5)]">
              {birthdayConfig.letter.salutation}
            </span>

            {!isTypingDone && (
              <button
                type="button"
                onClick={handleSkipTyping}
                className="flex items-center gap-1 px-3 py-1 rounded-full btn-platinum-silver text-[11px] font-bold tracking-wider uppercase cursor-pointer shrink-0"
                title="Skip typing animation"
              >
                <span>{birthdayConfig.letter.skipButtonText}</span>
                <FastForward className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Letter Content: Lora Medium + Bright Diamond White + Champagne Gold Highlights */}
          <div className="relative z-10 max-h-[52vh] sm:max-h-[56vh] overflow-y-auto overscroll-contain pr-2 pb-2 space-y-4 font-letter-body font-medium text-[15.5px] sm:text-[17.5px] text-[#F8F6F0] leading-[1.85]">
            {fullLetterText.slice(0, displayedTextLength).split('\n\n').map((para, idx) => (
              <p key={idx}>{renderHighlightedParagraph(para)}</p>
            ))}
            {!isTypingDone && (
              <span className="inline-block w-1.5 h-5 bg-[#E8C98B] animate-pulse ml-0.5 align-middle" />
            )}
          </div>

          {/* Letter Closing + Closing Heart Animation */}
          {isTypingDone && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="relative z-10 mt-4 pt-4 border-t border-[#D4AF70]/35 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <p className="font-handwriting text-xl sm:text-2xl text-[#E8C98B] font-semibold">
                  {birthdayConfig.letter.closing}
                </p>
                <div className="flex items-center gap-2">
                  <p className="font-serif-title text-xs sm:text-sm tracking-wide text-[#C8CDD5] whitespace-pre-line">
                    {birthdayConfig.letter.signature}
                  </p>
                  <motion.span
                    animate={{ scale: [1, 1.25, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="inline-flex items-center justify-center text-[#E8A2B8] drop-shadow-[0_0_10px_rgba(232,162,184,0.8)]"
                    aria-hidden="true"
                  >
                    <Heart className="w-4 h-4 fill-[#E8A2B8]" />
                  </motion.span>
                </div>
              </div>

              {/* Love Loop Button */}
              <motion.button
                type="button"
                onClick={handleProceedToGrandFinale}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full btn-neon-pink font-semibold text-xs tracking-[0.15em] shadow-lg cursor-pointer shrink-0"
              >
                <Heart className="w-3.5 h-3.5 fill-current" />
                <span>{birthdayConfig.letter.replayButtonText}</span>
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      )}

      {/* STEP 8C: Grand Birthday Finale Screen — Royal 3D Heart & Petal Celebration */}
      {mode === 'grand_finale' && (
        <motion.div
          key="finale-phase"
          initial={{ opacity: 0, scale: 0.88, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-30 max-w-2xl w-full p-6 sm:p-10 md:p-12 rounded-3xl glass-panel-glow border-2 border-[#D4AF70]/55 shadow-[0_28px_100px_rgba(0,0,0,0.85),0_0_65px_rgba(212,175,112,0.25)] flex flex-col items-center overflow-hidden"
          style={{ perspective: 1000 }}
        >
          {/* Glowing 3D Heart Formation */}
          <div className="relative flex items-center justify-center gap-3 sm:gap-4 mb-3">
            <motion.span
              animate={{ y: [-3, 3, -3], rotateY: [0, 20, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="text-sm text-[#C8CDD5] drop-shadow-[0_0_10px_rgba(200,205,213,0.7)]"
            >
              🤍
            </motion.span>
            <motion.span
              animate={{ y: [3, -4, 3], scale: [1, 1.15, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
              className="text-lg text-[#E8A2B8] drop-shadow-[0_0_12px_rgba(232,162,184,0.8)]"
            >
              💖
            </motion.span>

            {/* Central Royal Crown */}
            <motion.div
              animate={{ y: [-5, 5, -5], rotate: [0, 4, -4, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center justify-center p-3 rounded-full bg-[#D4AF70]/20 border border-[#E8C98B]/55 shadow-[0_0_30px_rgba(212,175,112,0.5)]"
            >
              <Crown className="w-8 h-8 sm:w-10 sm:h-10 text-[#E8C98B]" />
            </motion.div>

            <motion.span
              animate={{ y: [3, -4, 3], scale: [1, 1.15, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="text-lg text-[#E8C98B] drop-shadow-[0_0_12px_rgba(212,175,112,0.8)]"
            >
              💛
            </motion.span>
            <motion.span
              animate={{ y: [-3, 3, -3], rotateY: [0, -20, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
              className="text-sm text-[#C8CDD5] drop-shadow-[0_0_10px_rgba(200,205,213,0.7)]"
            >
              🤍
            </motion.span>
          </div>

          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] text-[#C8CDD5] uppercase mb-2">
            ✦ CELEBRATING YOU FOREVER ✦
          </p>

          <h2 className="font-cursive text-4xl sm:text-6xl md:text-7xl text-neon-gold font-normal mb-1 leading-none">
            {birthdayConfig.celebration.title}
          </h2>

          <h3 className="font-serif-title text-xl sm:text-3xl md:text-4xl text-[#F8F6F0] font-bold mb-3 drop-shadow-[0_0_20px_rgba(212,175,112,0.45)]">
            {birthdayConfig.celebration.recipientHighlight}
          </h3>

          <p className="font-letter-body text-sm sm:text-base text-[#F8F6F0]/90 font-medium max-w-lg mb-6 leading-relaxed">
            {birthdayConfig.celebration.message}
          </p>

          {/* Platinum-Silver, Champagne-Gold & Soft Rose Butterflies */}
          <div className="flex items-center gap-4 sm:gap-6 mb-6">
            <ButterflySvg color="#C8CDD5" size={34} />
            <ButterflySvg color="#E8C98B" size={42} />
            <ButterflySvg color="#E8A2B8" size={34} />
          </div>

          {/* Replay Experience Button */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <motion.button
              onClick={() => {
                fireGrandCelebration();
                onReplay();
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2.5 px-8 sm:px-10 py-3.5 sm:py-4 rounded-full btn-neon-pink font-semibold text-xs sm:text-sm tracking-[0.15em] text-white shadow-[0_0_40px_rgba(255,42,141,0.8)]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{birthdayConfig.celebration.replayText}</span>
            </motion.button>
          </div>

          <p className="mt-6 text-[10px] sm:text-xs text-pink-300/50 uppercase tracking-[0.2em]">
            {birthdayConfig.celebration.signature}
          </p>
        </motion.div>
      )}
    </div>
  );
};
