import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';
import { fireSparkleBurst } from '../utils/confetti';
import { WhiteRabbit3D } from './WhiteRabbit3D';
import { InteractiveLoveHeart3D } from './InteractiveLoveHeart3D';
import { TouchToBloomRose3D } from './TouchToBloomRose3D';

interface Screen3WelcomeProps {
  onContinue: () => void;
}

export const Screen3Welcome: React.FC<Screen3WelcomeProps> = ({ onContinue }) => {
  const [carrotFeedCount, setCarrotFeedCount] = useState<number>(0);

  const handleFeedCarrot = () => {
    setCarrotFeedCount((c) => c + 1);
    fireSparkleBurst(0.5, 0.35);
  };

  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 py-12 text-center overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute w-[340px] sm:w-[500px] h-[340px] sm:h-[500px] rounded-full bg-gradient-to-r from-pink-500/20 to-purple-600/20 blur-[90px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: -20 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-xl w-full p-6 sm:p-10 md:p-12 rounded-3xl glass-panel-glow border border-pink-500/40 shadow-[0_0_80px_rgba(255,42,141,0.3)] flex flex-col items-center"
      >
        {/* Interactive 3D White Rabbit Companion + Glowing Carrot Collectible */}
        <div className="relative flex flex-col items-center mb-2">
          <div className="relative flex items-center justify-center">
            <WhiteRabbit3D size={132} triggerHappy={carrotFeedCount} />
            <motion.button
              type="button"
              onClick={handleFeedCarrot}
              whileHover={{ scale: 1.18, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
              className="absolute -right-6 bottom-3 w-10 h-10 rounded-full bg-amber-400/20 border border-amber-300/50 shadow-[0_0_18px_rgba(245,208,97,0.65)] flex items-center justify-center text-lg cursor-pointer"
              title="Feed glowing carrot to bunny! 🥕✨"
              aria-label="Feed glowing carrot to bunny"
            >
              🥕
            </motion.button>
          </div>
          <p className="text-xs sm:text-sm font-medium text-rose-200/95 bg-pink-500/15 border border-pink-400/30 px-3.5 py-1 rounded-full shadow-sm">
            {carrotFeedCount > 0
              ? 'Semma tasty! Indha bunny-ku unna romba pudikkum di! 🐰💖'
              : 'Hey Angry Bird! Un chinna bunny unakkaga wait pannudhu 🐰❤️'}
          </p>
        </div>

        {/* Main Greeting Headline matching video */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="font-cursive text-4xl sm:text-6xl md:text-7xl text-neon-pink font-normal mb-2 leading-tight"
        >
          {birthdayConfig.welcome.greeting} <br />
          <span className="font-handwriting text-3xl sm:text-5xl md:text-6xl text-pink-100 block mt-1 drop-shadow-[0_0_20px_rgba(255,42,141,0.6)]">
            {birthdayConfig.welcome.highlightWord}
          </span>
        </motion.h2>

        {/* Decorative Divider */}
        <div className="my-5 flex items-center gap-3 text-pink-400/60">
          <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-pink-500/60" />
          <Sparkles className="w-3.5 h-3.5 text-pink-300" />
          <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-pink-500/60" />
        </div>

        {/* Staggered Message Paragraphs */}
        <div className="space-y-2 text-sm sm:text-base md:text-lg text-pink-50/90 font-light max-w-md leading-relaxed mb-8">
          {birthdayConfig.welcome.messageLines.map((line, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + idx * 0.15, duration: 0.6 }}
            >
              {line}
            </motion.p>
          ))}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="font-medium text-pink-300 pt-2 text-base sm:text-lg"
          >
            {birthdayConfig.welcome.closingLine}
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.15, duration: 0.6 }}
            className="text-xs sm:text-sm text-pink-100/75 italic pt-1"
          >
            This little world is made just for you ❤️
          </motion.p>
        </div>

        {/* Interactive 3D Love Heart & Touch-to-Bloom Rose */}
        <div className="w-full flex flex-col items-center gap-2 mb-5">
          <InteractiveLoveHeart3D />
          <TouchToBloomRose3D />
        </div>

        {/* Continue Button */}
        <motion.button
          onClick={() => {
            fireSparkleBurst(0.5, 0.5);
            onContinue();
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="group inline-flex items-center gap-3 px-8 sm:px-10 py-4 rounded-full btn-neon-pink font-semibold text-sm sm:text-base tracking-[0.15em] text-white shadow-xl"
        >
          <span>{birthdayConfig.welcome.continueButtonText}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </motion.button>

        {/* Subtle Rose-Gold Story Date Caption */}
        <p className="mt-5 text-[11px] sm:text-xs font-medium tracking-[0.16em] text-rose-200/80">
          August 4, 2024 — our story began.
        </p>
      </motion.div>
    </div>
  );
};
