import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Delete, RotateCcw, Sparkles } from 'lucide-react';
import { ButterflySvg } from './FloatingButterflies';
import { fireHeartConfetti } from '../utils/confetti';

interface LockScreenProps {
  onUnlock: () => void;
  onPinSuccess?: () => void;
}

const SECRET_PIN = '0408';

export const LockScreen: React.FC<LockScreenProps> = ({ onUnlock, onPinSuccess }) => {
  const [pin, setPin] = useState<string>('');
  const [status, setStatus] = useState<'locked' | 'error'>('locked');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  const cardRef = useRef<HTMLDivElement | null>(null);
  const errorTimerRef = useRef<number | null>(null);
  const unlockedRef = useRef<boolean>(false);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Cleanup error timer on unmount
  useEffect(() => {
    return () => {
      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    };
  }, []);

  // Zero-rerender 3D Parallax via direct DOM transform
  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    const applyTilt = (rx: number, ry: number) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (cardRef.current) {
          cardRef.current.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        }
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      applyTilt(-ny * 5, nx * 5);
    };

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      const ry = Math.max(-7, Math.min(7, e.gamma * 0.18));
      const rx = Math.max(-7, Math.min(7, (e.beta - 45) * 0.14));
      applyTilt(rx, ry);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('deviceorientation', handleOrientation);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [reducedMotion]);

  const evaluatePin = useCallback(
    (candidate: string) => {
      if (unlockedRef.current) return;

      if (candidate === SECRET_PIN) {
        unlockedRef.current = true;
        setErrorMsg('');
        // Trigger audio synchronously inside user gesture & unlock immediately
        onPinSuccess?.();
        if (!reducedMotion) {
          fireHeartConfetti();
        }
        onUnlock();
      } else {
        setStatus('error');
        setErrorMsg('Aiyoo! Wrong date da! 😂 Try again!');

        if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
        errorTimerRef.current = window.setTimeout(() => {
          setPin('');
          setStatus('locked');
        }, 550);
      }
    },
    [onPinSuccess, onUnlock, reducedMotion]
  );

  const handleDigit = useCallback(
    (digit: string) => {
      if (unlockedRef.current || status === 'error') return;
      setErrorMsg('');
      setPin((prev) => {
        if (prev.length >= 4) return prev;
        const next = prev + digit;
        if (next.length === 4) {
          evaluatePin(next);
        }
        return next;
      });
    },
    [evaluatePin, status]
  );

  const handleBackspace = useCallback(() => {
    if (unlockedRef.current || status === 'error') return;
    setErrorMsg('');
    setPin((prev) => prev.slice(0, -1));
  }, [status]);

  const handleClear = useCallback(() => {
    if (unlockedRef.current || status === 'error') return;
    setErrorMsg('');
    setPin('');
  }, [status]);

  // Physical keyboard support (0-9, Backspace, Escape/Delete, Enter)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (unlockedRef.current) return;
      if (e.key >= '0' && e.key <= '9') {
        handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        handleBackspace();
      } else if (e.key === 'Escape' || e.key === 'Delete') {
        handleClear();
      } else if (e.key === 'Enter' && pin.length === 4) {
        evaluatePin(pin);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [evaluatePin, handleBackspace, handleClear, handleDigit, pin]);

  const keypadDigits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <div
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 py-6 text-center overflow-hidden select-none"
      style={{ perspective: 1200 }}
    >
      {/* Ambient Rose-Gold & Burgundy Radial Lighting */}
      <div
        className="absolute w-[320px] sm:w-[540px] h-[320px] sm:h-[540px] rounded-full blur-[90px] pointer-events-none opacity-40"
        style={{
          background:
            'radial-gradient(circle, rgba(232,62,145,0.35) 0%, rgba(81,35,63,0.35) 45%, transparent 75%)',
        }}
      />

      {/* Animated Butterflies Orbiting Around the Lock (hidden on small mobile for 60fps PIN speed) */}
      {!reducedMotion && (
        <div className="hidden sm:block absolute inset-0 pointer-events-none z-[5] overflow-hidden">
          <motion.div
            animate={{
              x: [-18, 22, -18],
              y: [-20, 16, -20],
              rotate: [-8, 10, -8],
            }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[14%] left-[20%]"
          >
            <ButterflySvg color="#E83E91" size={44} />
          </motion.div>

          <motion.div
            animate={{
              x: [20, -20, 20],
              y: [16, -18, 16],
              rotate: [10, -8, 10],
            }}
            transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[20%] right-[20%]"
          >
            <ButterflySvg color="#D8B18C" size={40} />
          </motion.div>
        </div>
      )}

      {/* Main 3D Parallax Glassmorphic Lock Card */}
      <div ref={cardRef} className="relative z-20 max-w-md w-full transition-transform duration-150 ease-out">
        <motion.div
          animate={{
            x: status === 'error' && !reducedMotion ? [0, -10, 10, -8, 8, -4, 4, 0] : 0,
          }}
          transition={{ duration: 0.4 }}
          className="w-full p-6 sm:p-8 rounded-3xl glass-panel-glow border border-[#D8B18C]/40 shadow-[0_22px_65px_rgba(8,14,34,0.8)] flex flex-col items-center"
        >
          {/* 3D Floating Heart with Integrated Glowing Golden Lock */}
          <motion.div
            animate={reducedMotion ? undefined : { y: [-4, 4, -4] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative mb-3 flex items-center justify-center"
            style={{
              filter:
                'drop-shadow(0 0 18px rgba(232, 62, 145, 0.55)) drop-shadow(0 0 10px rgba(216, 177, 140, 0.35))',
            }}
          >
            <svg viewBox="0 0 140 130" className="w-22 h-22 sm:w-26 sm:h-26 overflow-visible">
              <defs>
                <radialGradient id="lockHeartGrad" cx="35%" cy="28%" r="72%">
                  <stop offset="0%" stopColor="#F5A6C8" />
                  <stop offset="32%" stopColor="#E83E91" />
                  <stop offset="72%" stopColor="#51233F" />
                  <stop offset="100%" stopColor="#080E22" />
                </radialGradient>
                <linearGradient id="roseGoldRim" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF4F7" />
                  <stop offset="45%" stopColor="#D8B18C" />
                  <stop offset="100%" stopColor="#F5A6C8" />
                </linearGradient>
                <linearGradient id="goldPadlock" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF4F7" />
                  <stop offset="50%" stopColor="#D8B18C" />
                  <stop offset="100%" stopColor="#9E7650" />
                </linearGradient>
              </defs>

              <path
                d="M70 118 C65 113, 14 78, 14 42 C14 21, 31 8, 50 8 C61 8, 67 14, 70 21 C73 14, 79 8, 90 8 C109 8, 126 21, 126 42 C126 78, 75 113, 70 118 Z"
                fill="url(#lockHeartGrad)"
                stroke="url(#roseGoldRim)"
                strokeWidth="2.5"
              />
              <ellipse
                cx="45"
                cy="33"
                rx="13"
                ry="7"
                transform="rotate(-25 45 33)"
                fill="#ffffff"
                opacity="0.3"
              />

              <g transform="translate(51, 41)">
                <path
                  d="M 8 20 V 12 A 11 11 0 0 1 30 12 V 20"
                  fill="none"
                  stroke="url(#goldPadlock)"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
                <rect
                  x="3"
                  y="19"
                  width="32"
                  height="25"
                  rx="6"
                  fill="url(#goldPadlock)"
                  stroke="#FFF4F7"
                  strokeWidth="1.1"
                />
                <circle cx="19" cy="29" r="3" fill="#080E22" />
                <path d="M 17.5 31 L 20.5 31 L 21.5 38 L 16.5 38 Z" fill="#080E22" />
              </g>
            </svg>
          </motion.div>

          {/* Locked Title & Instructions */}
          <div className="mb-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#101C3C]/80 border border-[#D8B18C]/35 text-[10px] sm:text-xs font-semibold tracking-[0.2em] text-[#D8B18C] uppercase">
            <Sparkles className="w-3 h-3 text-[#E83E91]" />
            <span>Private Love Lock</span>
          </div>

          <h1 className="font-cursive text-3xl sm:text-4xl text-neon-pink font-normal mt-1 leading-tight">
            A Secret Written in Our Story ❤️
          </h1>

          <p className="text-xs sm:text-sm text-[#F5A6C8]/85 font-light mt-1">
            Some dates are more special than others...
          </p>

          <p className="text-[11px] sm:text-xs text-[#FFF4F7]/75 font-medium mt-2 mb-4 tracking-wide">
            Enter the date our beautiful story began.
          </p>

          {/* 4 Premium PIN Indicators */}
          <div className="flex items-center justify-center gap-3.5 sm:gap-4 mb-3" aria-label="PIN progress">
            {[0, 1, 2, 3].map((slot) => {
              const isFilled = slot < pin.length;
              const isErr = status === 'error';

              return (
                <div
                  key={slot}
                  className={`w-11 h-12 sm:w-12 sm:h-13 rounded-2xl flex items-center justify-center border transition-all duration-150 ${
                    isErr
                      ? 'bg-rose-500/25 border-rose-400 shadow-[0_0_16px_rgba(244,63,94,0.6)] scale-105'
                      : isFilled
                      ? 'bg-gradient-to-br from-[#E83E91]/35 to-[#D8B18C]/25 border-[#D8B18C]/75 shadow-[0_0_16px_rgba(232,62,145,0.45)] scale-105'
                      : 'bg-[#080E22]/60 border-[#D8B18C]/25'
                  }`}
                >
                  {isFilled ? (
                    <span className="text-base sm:text-lg">💖</span>
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-[#D8B18C]/35" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Wrong Password Feedback */}
          <div className="min-h-[24px] mb-3 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {errorMsg && (
                <motion.p
                  key={errorMsg}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-xs sm:text-sm font-semibold text-[#D8B18C]"
                >
                  {errorMsg}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Custom 3D Glass Numeric Keypad */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 w-full max-w-[270px] sm:max-w-[290px]">
            {keypadDigits.map((digit) => (
              <motion.button
                key={digit}
                type="button"
                onClick={() => handleDigit(digit)}
                whileTap={{ scale: 0.92, y: 2 }}
                className="h-12 sm:h-14 rounded-2xl bg-gradient-to-b from-white/12 to-white/4 border border-[#D8B18C]/30 hover:border-[#D8B18C]/70 text-[#FFF4F7] font-royal text-lg sm:text-xl font-semibold shadow-[0_5px_12px_rgba(8,14,34,0.5)] hover:shadow-[0_0_18px_rgba(232,62,145,0.38)] transition-colors cursor-pointer touch-manipulation"
              >
                {digit}
              </motion.button>
            ))}

            <motion.button
              type="button"
              onClick={handleClear}
              whileTap={{ scale: 0.92, y: 2 }}
              aria-label="Clear PIN"
              className="h-12 sm:h-14 rounded-2xl bg-gradient-to-b from-white/10 to-white/3 border border-[#D8B18C]/25 hover:border-[#D8B18C]/60 text-[#F5A6C8] hover:text-white flex items-center justify-center gap-1 text-xs font-semibold tracking-wider uppercase shadow-[0_5px_12px_rgba(8,14,34,0.45)] transition-colors cursor-pointer touch-manipulation"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => handleDigit('0')}
              whileTap={{ scale: 0.92, y: 2 }}
              className="h-12 sm:h-14 rounded-2xl bg-gradient-to-b from-white/12 to-white/4 border border-[#D8B18C]/30 hover:border-[#D8B18C]/70 text-[#FFF4F7] font-royal text-lg sm:text-xl font-semibold shadow-[0_5px_12px_rgba(8,14,34,0.5)] hover:shadow-[0_0_18px_rgba(232,62,145,0.38)] transition-colors cursor-pointer touch-manipulation"
            >
              0
            </motion.button>

            <motion.button
              type="button"
              onClick={handleBackspace}
              whileTap={{ scale: 0.92, y: 2 }}
              aria-label="Backspace"
              className="h-12 sm:h-14 rounded-2xl bg-gradient-to-b from-white/10 to-white/3 border border-[#D8B18C]/25 hover:border-[#D8B18C]/60 text-[#F5A6C8] hover:text-white flex items-center justify-center shadow-[0_5px_12px_rgba(8,14,34,0.45)] transition-colors cursor-pointer touch-manipulation"
            >
              <Delete className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
