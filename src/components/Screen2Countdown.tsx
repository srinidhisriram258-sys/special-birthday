import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Heart, ArrowRight, PartyPopper } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';
import { fireHeartConfetti } from '../utils/confetti';
import { WishFountain3D } from './WishFountain3D';

interface Screen2CountdownProps {
  onContinue: () => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
  totalMs: number;
}

export const Screen2Countdown: React.FC<Screen2CountdownProps> = ({ onContinue }) => {
  const calculateTimeLeft = (): TimeRemaining => {
    const target = new Date(birthdayConfig.birthdayDate).getTime();
    const now = new Date().getTime();
    const diff = target - now;

    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true, totalMs: 0 };
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds, isExpired: false, totalMs: diff };
  };

  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      const updated = calculateTimeLeft();
      setTimeLeft(updated);
      if (updated.isExpired) {
        fireHeartConfetti();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => (num < 10 ? `0${num}` : `${num}`);

  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 py-12 text-center overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute w-[360px] sm:w-[600px] h-[360px] sm:h-[600px] rounded-full bg-pink-600/10 blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -30, scale: 0.95 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-xl w-full p-5 sm:p-9 md:p-10 rounded-3xl glass-panel-glow border border-pink-500/35 shadow-[0_0_80px_rgba(255,42,141,0.25)] flex flex-col items-center"
      >
        {/* Badge */}
        <div className="mb-4 inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/30 text-[11px] sm:text-xs font-semibold tracking-[0.2em] text-pink-300">
          <Clock className="w-3.5 h-3.5 text-pink-400" />
          <span>{birthdayConfig.countdown.badge}</span>
        </div>

        {/* Cursive Subtitle matching reference video */}
        <h3 className="font-cursive text-2xl sm:text-4xl text-neon-pink mb-2 font-normal leading-relaxed">
          {birthdayConfig.countdown.subtitle}
        </h3>

        {/* Section title */}
        <h2 className="font-serif-title text-xl sm:text-3xl font-bold text-white mb-6">
          {timeLeft.isExpired
            ? birthdayConfig.countdown.celebrationHeadline
            : birthdayConfig.countdown.title}
        </h2>

        {/* Responsive Countdown Grid Cards */}
        <div className="grid grid-cols-4 gap-1.5 sm:gap-3 md:gap-4 w-full mb-6">
          {[
            { label: 'DAYS', value: timeLeft.days },
            { label: 'HOURS', value: timeLeft.hours },
            { label: 'MINUTES', value: timeLeft.minutes },
            { label: 'SECONDS', value: timeLeft.seconds },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -3 }}
              className="flex flex-col items-center justify-center p-2 sm:p-3.5 md:p-4 rounded-xl sm:rounded-2xl bg-black/40 backdrop-blur-md border border-pink-500/25 shadow-[0_0_20px_rgba(255,42,141,0.15)] min-w-0 overflow-hidden"
            >
              <span className="font-royal text-xl sm:text-3xl md:text-4xl font-extrabold text-neon-pink tracking-tight drop-shadow-[0_0_12px_rgba(255,42,141,0.8)] truncate">
                {formatNumber(item.value)}
              </span>
              <span className="text-[7.5px] sm:text-[10px] md:text-xs font-semibold tracking-[0.15em] sm:tracking-[0.2em] text-pink-200/70 mt-1 uppercase truncate w-full text-center">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Note from reference video */}
        <p className="text-xs sm:text-sm text-pink-100/70 font-light max-w-sm mb-6 flex items-center justify-center gap-1.5">
          <span>{birthdayConfig.countdown.note}</span>
        </p>

        {/* Continue Button */}
        <motion.button
          onClick={() => {
            fireHeartConfetti();
            onContinue();
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="group inline-flex items-center gap-3 px-7 sm:px-9 py-3 sm:py-4 rounded-full btn-neon-pink font-semibold text-xs sm:text-sm tracking-[0.15em] text-white shadow-lg"
        >
          {timeLeft.isExpired ? (
            <PartyPopper className="w-4 h-4 text-white" />
          ) : (
            <Heart className="w-4 h-4 text-white fill-white animate-pulse" />
          )}
          <span>{timeLeft.isExpired ? "CELEBRATE PANNALAMA! 🎉" : "CELEBRATION-KU POALAMA ✦"}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </motion.button>

        <WishFountain3D />
      </motion.div>
    </div>
  );
};
