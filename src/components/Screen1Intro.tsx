import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Crown, ArrowRight } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';
import { IntroMagicBackdrop } from './IntroMagicBackdrop';

interface Screen1IntroProps {
  onEnter: () => void;
}

export const Screen1Intro: React.FC<Screen1IntroProps> = ({ onEnter }) => {
  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 py-12 text-center overflow-hidden">
      {/* Decorative ambient glowing rings */}
      <div className="absolute w-[320px] sm:w-[540px] md:w-[700px] h-[320px] sm:h-[540px] md:h-[700px] rounded-full border border-pink-500/15 pointer-events-none animate-[spin_60s_linear_infinite]" />
      <div className="absolute w-[240px] sm:w-[420px] md:w-[560px] h-[240px] sm:h-[420px] md:h-[560px] rounded-full border border-purple-500/10 pointer-events-none animate-[spin_40s_linear_infinite_reverse]" />

      {/* Magical Flying Butterflies, Golden Particle Trails, Floating 3D Hearts & Twinkling Stars */}
      <IntroMagicBackdrop />

      {/* Main Glassmorphic Hero Container */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -30, scale: 0.95 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-2xl w-full p-6 sm:p-10 md:p-12 rounded-3xl glass-panel-glow border border-pink-500/30 shadow-[0_0_80px_rgba(255,42,141,0.25)] flex flex-col items-center"
      >
        {/* Crown Icon with Gold Glow */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-4 inline-flex items-center justify-center p-3 rounded-full bg-gradient-to-tr from-amber-500/20 to-pink-500/20 border border-amber-300/30 shadow-[0_0_20px_rgba(245,208,97,0.3)]"
        >
          <Crown className="w-7 h-7 sm:w-8 sm:h-8 text-amber-300" />
        </motion.div>

        {/* Eyebrow Badge */}
        <div className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/30 text-xs sm:text-sm font-semibold tracking-[0.25em] text-pink-300">
          <Sparkles className="w-3.5 h-3.5 text-pink-400 animate-spin" style={{ animationDuration: '6s' }} />
          <span>{birthdayConfig.intro.badge}</span>
          <Sparkles className="w-3.5 h-3.5 text-pink-400 animate-spin" style={{ animationDuration: '6s' }} />
        </div>

        {/* Main Headline */}
        <h1 className="font-serif-title text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-2 leading-[1.15]">
          {birthdayConfig.intro.headline} <br />
          <span className="font-cursive text-4xl sm:text-6xl md:text-7xl font-normal text-neon-pink block mt-1">
            {birthdayConfig.intro.subheadline}
          </span>
        </h1>

        {/* Romantic Description */}
        <p className="mt-4 text-sm sm:text-base md:text-lg text-pink-100/80 max-w-lg font-light leading-relaxed mb-8">
          {birthdayConfig.intro.description}
        </p>

        {/* Luminous Enter Button */}
        <motion.button
          onClick={onEnter}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="group relative inline-flex items-center gap-3 px-8 sm:px-10 py-4 sm:py-5 rounded-full btn-neon-pink font-semibold text-sm sm:text-base tracking-[0.15em] text-white overflow-hidden"
        >
          {/* Shimmer line passing through */}
          <span className="absolute top-0 left-0 -translate-x-full w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:translate-x-full transition-transform duration-1000 ease-out" />
          
          <Heart className="w-4 h-4 text-white fill-white animate-pulse" />
          <span>{birthdayConfig.intro.enterButtonText}</span>
          <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
        </motion.button>

        {/* Footer caption */}
        <p className="mt-8 text-[11px] sm:text-xs tracking-[0.2em] uppercase text-pink-300/50 font-medium">
          {birthdayConfig.intro.footerText}
        </p>
      </motion.div>
    </div>
  );
};
