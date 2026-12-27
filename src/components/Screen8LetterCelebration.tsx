import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, RotateCcw, FastForward, Crown } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';
import { GoldenHeartFireworksCanvas } from './GoldenHeartFireworksCanvas';
import { fireGrandCelebration, fireHeartConfetti } from '../utils/confetti';
import { ButterflySvg } from './FloatingButterflies';

const HIGHLIGHT_PHRASES = [
  'My Princess',
  'Rani maadhiri',
  'rani maadhiri',
  'August 4, 2024',
  'tuition-la',
  "God's Gift",
  'my Hassini',
  'Hassini',
  'Forever',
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
  // Mode: 'jar' (Cinematic 3D Envelope) | 'letter' (Reading letter) | 'grand_finale' (Ultimate 3D Love Universe)
  const [mode, setMode] = useState<'jar' | 'letter' | 'grand_finale'>('jar');
  const [envelopeOpening, setEnvelopeOpening] = useState<boolean>(false);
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
    if (envelopeOpening) return;
    setEnvelopeOpening(true);
    fireHeartConfetti();
    window.setTimeout(() => {
      setEnvelopeOpening(false);
      setMode('letter');
    }, 620);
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
      {/* Active Golden Heart Fireworks Simulation on Finale (behind z-30 message card) */}
      {mode === 'grand_finale' && <GoldenHeartFireworksCanvas active={true} />}

      {/* Namma Kadhal Payanam ❤️ — Love Journey Counter at Top of Screen 8 */}
      {mode !== 'grand_finale' && (
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-2xl w-full mb-6 px-4 py-5 sm:py-6 rounded-3xl bg-[#070707]/65 backdrop-blur-md border border-[#D4AF70]/35 shadow-[0_0_55px_rgba(212,175,112,0.16)] flex flex-col items-center overflow-hidden"
          aria-label="Namma Kadhal Payanam Love Journey Counter"
        >
          {/* Subtle Floating Golden Hearts & Sparkles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            <span className="absolute top-3 left-6 text-xs text-[#E8C98B]/70 animate-pulse">✦</span>
            <span className="absolute top-4 right-7 text-xs text-[#E8A2B8]/70 animate-pulse">💛</span>
            <span className="absolute bottom-3 left-8 text-xs text-[#C8CDD5]/60 animate-pulse">✧</span>
            <span className="absolute bottom-3 right-8 text-xs text-[#E8C98B]/70 animate-pulse">✨</span>
          </div>

          <p className="font-serif-title text-[11px] sm:text-xs font-bold tracking-[0.26em] text-[#E8C98B] uppercase mb-1">
            OUR LOVE JOURNEY ❤️
          </p>

          <h2 className="font-cursive text-3xl sm:text-4xl text-[#F8F6F0] font-normal mb-2">
            Namma Kadhal Payanam ❤️
          </h2>

          {/* Central Glowing Golden Heart */}
          <motion.div
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="my-1.5 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#D4AF70]/15 border border-[#E8C98B]/50 shadow-[0_0_24px_rgba(212,175,112,0.55)]"
          >
            <Heart className="w-5 h-5 text-[#E8C98B] fill-[#D4AF70]" />
          </motion.div>

          {/* Large Glowing Champagne Gold 876 DAYS */}
          <p className="font-royal text-4xl sm:text-6xl font-extrabold tracking-wider text-[#E8C98B] drop-shadow-[0_0_24px_rgba(212,175,112,0.85)] mt-1">
            876 DAYS
          </p>

          <p className="font-serif-title text-sm sm:text-base font-semibold text-[#F8F6F0] tracking-wide mt-1">
            2 Years · 4 Months · 24 Days
          </p>

          <p className="text-xs sm:text-sm font-medium tracking-[0.12em] text-[#C8CDD5] mt-1">
            August 4, 2024 — December 28, 2026
          </p>

          <p className="font-handwriting text-lg sm:text-2xl text-[#E8C98B]/95 italic mt-2.5 max-w-lg leading-snug">
            “Oru naal start aana namma story… ovvoru naalum enakku special di, Hassini. ❤️”
          </p>
        </motion.section>
      )}

      {/* STEP 8A: Cinematic 3D Royal Envelope Opening in Heart Universe */}
      {mode === 'jar' && (
        <motion.div
          key="jar-phase"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92 }}
          className="relative z-10 max-w-lg w-full p-6 sm:p-10 rounded-3xl glass-panel-glow border-2 border-[#D4AF70]/55 shadow-[0_0_90px_rgba(212,175,112,0.28)] flex flex-col items-center overflow-hidden"
          style={{ perspective: 1100 }}
        >
          {/* Floating 3D Hearts & Colourful Butterflies Around Envelope */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            <motion.span
              animate={{ y: [0, -14, 0], rotateY: [0, 25, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-6 left-6 text-xl text-[#E8C98B] drop-shadow-[0_0_10px_rgba(212,175,112,0.8)]"
            >
              💛
            </motion.span>
            <motion.span
              animate={{ y: [0, -12, 0], rotateY: [0, -25, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="absolute top-8 right-7 text-xl text-[#E8A2B8] drop-shadow-[0_0_10px_rgba(232,162,184,0.8)]"
            >
              💖
            </motion.span>
            <div className="absolute bottom-6 left-5 opacity-80">
              <ButterflySvg color="#C8CDD5" size={28} />
            </div>
            <div className="absolute bottom-7 right-5 opacity-85">
              <ButterflySvg color="#E8C98B" size={30} />
            </div>
          </div>

          <h2 className="relative z-10 font-cursive text-4xl sm:text-5xl text-neon-gold mb-5 font-normal">
            {birthdayConfig.letter.jarTitle}
          </h2>

          {/* Large Interactive 3D Royal Envelope */}
          <motion.div
            onClick={handleOpenJar}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="relative z-10 cursor-pointer group my-3 flex flex-col items-center justify-center"
            style={{ perspective: 950 }}
          >
            {/* Emerging Golden Light */}
            {envelopeOpening && (
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1.5 }}
                className="absolute inset-0 rounded-full bg-radial from-[#F3DCAA]/80 via-[#D4AF70]/35 to-transparent blur-xl pointer-events-none"
              />
            )}

            <div className="relative w-64 sm:w-72 h-44 sm:h-48">
              {/* Rising Inner Letter */}
              <motion.div
                animate={{ y: envelopeOpening ? -42 : 4, opacity: envelopeOpening ? 1 : 0.7 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-x-4 top-3 bottom-4 rounded-xl bg-[#070707] border border-[#E8C98B]/75 flex flex-col items-center justify-center p-3 shadow-[0_0_25px_rgba(212,175,112,0.45)] z-10"
              >
                <span className="font-serif-title text-sm font-bold text-[#E8C98B]">
                  {birthdayConfig.letter.salutation}
                </span>
                <span className="text-[11px] text-[#C8CDD5] mt-1">
                  Tap to read your love journey ❤️
                </span>
              </motion.div>

              {/* Envelope Body */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#16151B] via-[#0B0B0E] to-[#070707] border-2 border-[#D4AF70]/75 shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_32px_rgba(212,175,112,0.28)] overflow-hidden">
                {/* 3D Opening Flap */}
                <motion.div
                  animate={{ rotateX: envelopeOpening ? 168 : 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: 'top center' }}
                  className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#241E14] to-[#101014] border-b border-[#D4AF70]/65"
                />
                {/* Heart Wax Seal */}
                {!envelopeOpening && (
                  <div className="absolute top-16 left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-gradient-to-br from-[#F3DCAA] via-[#D4AF70] to-[#9E763B] border border-[#F8F6F0]/70 shadow-[0_0_20px_rgba(212,175,112,0.85)] flex items-center justify-center z-20">
                    <Heart className="w-5 h-5 text-[#070707] fill-[#070707]" />
                  </div>
                )}
              </div>
            </div>

            <p className="mt-5 text-xs sm:text-sm text-[#E8C98B] font-medium flex items-center gap-1.5 animate-pulse">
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

          {/* Letter Content: Readable Body + Bright Diamond White + Champagne Gold Highlights */}
          <div className="relative z-10 max-h-[52vh] sm:max-h-[56vh] overflow-y-auto overscroll-contain pr-2 pb-2 space-y-4 font-letter-body font-medium text-[15.5px] sm:text-[17px] text-[#F8F6F0] leading-[1.85]">
            {fullLetterText.slice(0, displayedTextLength).split('\n\n').map((para, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
              >
                {renderHighlightedParagraph(para)}
              </motion.p>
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

              {/* My Last Surprise Button (only after complete letter is read) */}
              <motion.button
                type="button"
                onClick={handleProceedToGrandFinale}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full btn-neon-pink font-semibold text-xs tracking-[0.15em] shadow-lg cursor-pointer shrink-0"
              >
                <Heart className="w-3.5 h-3.5 fill-current" />
                <span>My Last Surprise ❤️</span>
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

          {/* Word-by-Word Cinematic Reveal of Final Emotional Message */}
          <p className="font-handwriting text-2xl sm:text-4xl text-[#E8C98B] leading-snug mb-4 drop-shadow-[0_0_22px_rgba(248,246,240,0.45)] max-w-xl">
            {'Un smile dhaan enakku podhum di, Hassini. Happy Birthday, my forever special person! ❤️'
              .split(' ')
              .map((word, wIdx) => (
                <motion.span
                  key={wIdx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + wIdx * 0.08, duration: 0.45 }}
                  className="inline-block mr-1.5"
                >
                  {word}
                </motion.span>
              ))}
          </p>

          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] text-[#C8CDD5] uppercase mb-2">
            ✦ ONCE AGAIN, HAPPY BIRTHDAY MY HASSINI! ❤️ ✦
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
