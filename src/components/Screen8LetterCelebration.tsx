import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, RotateCcw, FastForward, Crown } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';
import { FireworksCanvas } from './FireworksCanvas';
import { fireGrandCelebration, fireHeartConfetti } from '../utils/confetti';
import { ButterflySvg } from './FloatingButterflies';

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

      {/* STEP 8B: Letter Reading with Typewriter Effect */}
      {mode === 'letter' && (
        <motion.div
          key="letter-phase"
          initial={{ opacity: 0, y: 25, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -25, scale: 0.95 }}
          className="relative z-10 max-w-xl w-full p-5 sm:p-8 rounded-3xl bg-white/95 text-slate-800 shadow-[0_25px_80px_rgba(0,0,0,0.8),0_0_60px_rgba(255,42,141,0.5)] border-2 border-pink-300/60 flex flex-col text-left"
        >
          {/* Header row with SKIP pill button matching video */}
          <div className="flex items-center justify-between pb-3 border-b border-pink-200/60 mb-3">
            <span className="font-handwriting text-2xl sm:text-3xl text-pink-700 font-bold">
              {birthdayConfig.letter.salutation}
            </span>

            {!isTypingDone && (
              <button
                onClick={handleSkipTyping}
                className="flex items-center gap-1 px-3 py-1 rounded-full bg-pink-100 hover:bg-pink-200 text-pink-700 text-[11px] font-bold tracking-wider uppercase transition-colors"
                title="Skip typing animation"
              >
                <span>{birthdayConfig.letter.skipButtonText}</span>
                <FastForward className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Letter Content with Typewriter / Scroll Area */}
          <div className="max-h-[46vh] sm:max-h-[50vh] overflow-y-auto pr-2 space-y-3 font-handwriting text-lg sm:text-xl text-slate-700 leading-relaxed">
            {fullLetterText.slice(0, displayedTextLength).split('\n\n').map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
            {!isTypingDone && <span className="inline-block w-1.5 h-4 bg-pink-500 animate-pulse ml-0.5" />}
          </div>

          {/* Letter Closing */}
          {isTypingDone && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-4 pt-3 border-t border-pink-200/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
            >
              <div>
                <p className="font-handwriting text-xl text-pink-600 font-semibold">
                  {birthdayConfig.letter.closing}
                </p>
                <p className="font-royal text-xs tracking-widest text-slate-500 uppercase">
                  {birthdayConfig.letter.signature}
                </p>
              </div>

              {/* Love Loop Button matching video */}
              <motion.button
                onClick={handleProceedToGrandFinale}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full btn-neon-pink font-semibold text-xs tracking-[0.15em] text-white shadow-lg"
              >
                <Heart className="w-3.5 h-3.5 text-white fill-white" />
                <span>{birthdayConfig.letter.replayButtonText}</span>
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      )}

      {/* STEP 8C: Grand Birthday Finale Screen */}
      {mode === 'grand_finale' && (
        <motion.div
          key="finale-phase"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-30 max-w-2xl w-full p-6 sm:p-10 md:p-12 rounded-3xl glass-panel-glow border-2 border-pink-400/60 shadow-[0_0_100px_rgba(255,42,141,0.4)] flex flex-col items-center"
        >
          {/* Crown */}
          <motion.div
            animate={{ y: [-5, 5, -5], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="mb-3 inline-flex items-center justify-center p-3 rounded-full bg-amber-400/20 border border-amber-300/40 shadow-[0_0_30px_rgba(245,208,97,0.5)]"
          >
            <Crown className="w-8 h-8 sm:w-10 sm:h-10 text-amber-300" />
          </motion.div>

          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] text-pink-300 uppercase mb-2">
            ✦ CELEBRATING YOU FOREVER ✦
          </p>

          <h2 className="font-cursive text-4xl sm:text-6xl md:text-7xl text-neon-pink font-normal mb-1 leading-none">
            {birthdayConfig.celebration.title}
          </h2>

          <h3 className="font-serif-title text-xl sm:text-3xl md:text-4xl text-white font-bold mb-3 drop-shadow-[0_0_20px_rgba(255,42,141,0.6)]">
            {birthdayConfig.celebration.recipientHighlight}
          </h3>

          <p className="text-xs sm:text-base text-pink-100/90 font-light max-w-lg mb-6 leading-relaxed">
            {birthdayConfig.celebration.message}
          </p>

          {/* Floating celebratory butterflies */}
          <div className="flex items-center gap-4 sm:gap-6 mb-6">
            <ButterflySvg color="#ff2a8d" size={36} />
            <ButterflySvg color="#ffd700" size={42} />
            <ButterflySvg color="#c77dff" size={36} />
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
