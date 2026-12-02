import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Delete, RotateCcw, Sparkles } from 'lucide-react';
import { ButterflySvg } from './FloatingButterflies';
import { fireGrandCelebration, fireHeartConfetti, fireSparkleBurst } from '../utils/confetti';

interface LockScreenProps {
  onUnlock: () => void;
  onPinSuccess?: () => void;
}

const SECRET_PIN = '0408';

export const LockScreen: React.FC<LockScreenProps> = ({ onUnlock, onPinSuccess }) => {
  const [pin, setPin] = useState<string>('');
  const [status, setStatus] = useState<'locked' | 'error' | 'unlocked'>('locked');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  const errorTimerRef = useRef<number | null>(null);
  const unlockTimerRef = useRef<number | null>(null);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
      if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current);
    };
  }, []);

  // 3D Parallax responding to mouse movement & device orientation
  useEffect(() => {
    if (reducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
      const ny = (e.clientY / window.innerHeight - 0.5) * 2; // -1 to 1
      setTilt({
        rx: -ny * 6,
        ry: nx * 6,
      });
    };

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      const ry = Math.max(-8, Math.min(8, e.gamma * 0.2));
      const rx = Math.max(-8, Math.min(8, (e.beta - 45) * 0.15));
      setTilt({ rx, ry });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('deviceorientation', handleOrientation);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [reducedMotion]);

  const evaluatePin = useCallback(
    (candidate: string) => {
      if (status === 'unlocked') return;

      if (candidate === SECRET_PIN) {
        setStatus('unlocked');
        setErrorMsg('');
        onPinSuccess?.();
        fireHeartConfetti();
        fireGrandCelebration();
        setTimeout(() => fireSparkleBurst(0.5, 0.45), 250);

        unlockTimerRef.current = window.setTimeout(() => {
          onUnlock();
        }, 2500);
      } else {
        setStatus('error');
        setErrorMsg('Aiyoo! Wrong date da! 😂 Try again!');

        if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
        errorTimerRef.current = window.setTimeout(() => {
          setPin('');
          setStatus('locked');
        }, 650);
      }
    },
    [onPinSuccess, onUnlock, status]
  );

  const handleDigit = useCallback(
    (digit: string) => {
      if (status !== 'locked') return;
      setErrorMsg('');
      if (pin.length >= 4) return;
      const next = pin + digit;
      setPin(next);
      if (next.length === 4) {
        if (next === SECRET_PIN) {
          // Trigger audio synchronously within the user's click/keypress gesture
          evaluatePin(next);
        } else {
          setTimeout(() => evaluatePin(next), 120);
        }
      }
    },
    [evaluatePin, pin, status]
  );

  const handleBackspace = useCallback(() => {
    if (status !== 'locked') return;
    setErrorMsg('');
    setPin((prev) => prev.slice(0, -1));
  }, [status]);

  const handleClear = useCallback(() => {
    if (status !== 'locked') return;
    setErrorMsg('');
    setPin('');
  }, [status]);

  // Physical keyboard support (0-9, Backspace, Escape/Delete, Enter)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (status === 'unlocked') return;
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
  }, [evaluatePin, handleBackspace, handleClear, handleDigit, pin, status]);

  const keypadDigits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <div
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 py-8 text-center overflow-hidden select-none"
      style={{ perspective: 1200 }}
    >
      {/* Ambient Rose-Gold & Burgundy Radial Lighting */}
      <div
        className="absolute w-[340px] sm:w-[580px] h-[340px] sm:h-[580px] rounded-full blur-[120px] pointer-events-none opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(255,42,141,0.35) 0%, rgba(123,13,71,0.35) 45%, transparent 75%)',
        }}
      />
      <div
        className="absolute w-[260px] sm:w-[440px] h-[260px] sm:h-[440px] rounded-full blur-[100px] pointer-events-none opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(245,208,97,0.35) 0%, transparent 70%)',
        }}
      />

      {/* Magical Golden Portal Expansion on Unlock */}
      <AnimatePresence>
        {status === 'unlocked' && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 18, opacity: [0.1, 0.9, 0.95] }}
            transition={{ duration: 2.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed w-32 h-32 rounded-full pointer-events-none z-40"
            style={{
              background:
                'radial-gradient(circle, rgba(255,245,200,0.95) 0%, rgba(245,208,97,0.65) 35%, rgba(255,42,141,0.35) 65%, transparent 80%)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Animated Butterflies Orbiting Around the Lock */}
      {!reducedMotion && (
        <div className="absolute inset-0 pointer-events-none z-[5] overflow-hidden">
          <motion.div
            animate={{
              x: [-18, 22, -18],
              y: [-20, 16, -20],
              rotate: [-8, 10, -8],
            }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[14%] left-[10%] sm:left-[22%]"
          >
            <ButterflySvg color="#ff2a8d" size={44} />
          </motion.div>

          <motion.div
            animate={{
              x: [20, -20, 20],
              y: [16, -18, 16],
              rotate: [10, -8, 10],
            }}
            transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[20%] right-[10%] sm:right-[22%]"
          >
            <ButterflySvg color="#ffd700" size={40} />
          </motion.div>

          <motion.div
            animate={{
              x: [-14, 18, -14],
              y: [14, -14, 14],
              rotate: [-6, 8, -6],
            }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block absolute bottom-[16%] left-[18%]"
          >
            <ButterflySvg color="#c77dff" size={38} />
          </motion.div>
        </div>
      )}

      {/* Main 3D Parallax Glassmorphic Lock Card */}
      <motion.div
        animate={{
          rotateX: reducedMotion ? 0 : tilt.rx,
          rotateY: reducedMotion ? 0 : tilt.ry,
          x: status === 'error' && !reducedMotion ? [0, -12, 12, -10, 10, -5, 5, 0] : 0,
        }}
        transition={
          status === 'error'
            ? { duration: 0.45 }
            : { type: 'spring', stiffness: 120, damping: 18 }
        }
        className="relative z-20 max-w-md w-full p-6 sm:p-8 rounded-3xl glass-panel-glow border border-rose-300/30 shadow-[0_25px_80px_rgba(0,0,0,0.85),0_0_60px_rgba(255,42,141,0.22)] flex flex-col items-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* 3D Floating Heart with Integrated Glowing Golden Lock */}
        <motion.div
          animate={
            status === 'unlocked'
              ? { scale: [1, 1.25, 1.1], y: [0, -10, 0] }
              : status === 'error' && !reducedMotion
              ? { scale: [1, 0.94, 1.04, 1] }
              : reducedMotion
              ? undefined
              : { y: [-5, 5, -5] }
          }
          transition={
            status === 'locked'
              ? { duration: 3.5, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.5 }
          }
          className="relative mb-4 flex items-center justify-center"
          style={{
            filter:
              status === 'unlocked'
                ? 'drop-shadow(0 0 28px rgba(245, 208, 97, 0.95)) drop-shadow(0 0 40px rgba(255, 42, 141, 0.7))'
                : 'drop-shadow(0 0 22px rgba(255, 42, 141, 0.65)) drop-shadow(0 0 12px rgba(245, 208, 97, 0.4))',
          }}
        >
          <svg viewBox="0 0 140 130" className="w-24 h-24 sm:w-28 sm:h-28 overflow-visible">
            <defs>
              <radialGradient id="lockHeartGrad" cx="35%" cy="28%" r="72%">
                <stop offset="0%" stopColor="#ffc2d9" />
                <stop offset="32%" stopColor="#ff2a8d" />
                <stop offset="72%" stopColor="#8a0e45" />
                <stop offset="100%" stopColor="#260517" />
              </radialGradient>
              <linearGradient id="roseGoldRim" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff3b0" />
                <stop offset="45%" stopColor="#f5d061" />
                <stop offset="100%" stopColor="#f4a6b6" />
              </linearGradient>
              <linearGradient id="goldPadlock" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff8d6" />
                <stop offset="50%" stopColor="#f5d061" />
                <stop offset="100%" stopColor="#c98a1e" />
              </linearGradient>
            </defs>

            {/* 3D Heart Body */}
            <path
              d="M70 118 C65 113, 14 78, 14 42 C14 21, 31 8, 50 8 C61 8, 67 14, 70 21 C73 14, 79 8, 90 8 C109 8, 126 21, 126 42 C126 78, 75 113, 70 118 Z"
              fill="url(#lockHeartGrad)"
              stroke="url(#roseGoldRim)"
              strokeWidth="2.5"
            />
            {/* 3D Specular Highlight */}
            <ellipse
              cx="45"
              cy="33"
              rx="13"
              ry="7"
              transform="rotate(-25 45 33)"
              fill="#ffffff"
              opacity="0.32"
            />

            {/* Integrated Glowing Golden Padlock */}
            <g transform="translate(51, 41)">
              {/* Lock Shackle (animates open when unlocked) */}
              <motion.path
                d="M 8 20 V 12 A 11 11 0 0 1 30 12 V 20"
                fill="none"
                stroke="url(#goldPadlock)"
                strokeWidth="4.2"
                strokeLinecap="round"
                animate={
                  status === 'unlocked'
                    ? { y: -7, rotate: -22, originX: '8px', originY: '20px' }
                    : { y: 0, rotate: 0 }
                }
                transition={{ duration: 0.55, ease: 'easeOut' }}
              />
              {/* Lock Body */}
              <rect
                x="3"
                y="19"
                width="32"
                height="25"
                rx="6"
                fill="url(#goldPadlock)"
                stroke="#fff3b0"
                strokeWidth="1.2"
              />
              {/* Heart Keyhole */}
              <circle cx="19" cy="29" r="3" fill="#260517" />
              <path d="M 17.5 31 L 20.5 31 L 21.5 38 L 16.5 38 Z" fill="#260517" />
            </g>
          </svg>
        </motion.div>

        {status !== 'unlocked' ? (
          <>
            {/* Locked Title & Instructions */}
            <div className="mb-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-300/30 text-[10px] sm:text-xs font-semibold tracking-[0.2em] text-amber-200 uppercase">
              <Sparkles className="w-3 h-3 text-amber-300" />
              <span>Private Love Lock</span>
            </div>

            <h1 className="font-cursive text-3xl sm:text-4xl text-neon-pink font-normal mt-1 leading-tight">
              A Secret Written in Our Story ❤️
            </h1>

            <p className="text-xs sm:text-sm text-rose-200/80 font-light mt-1">
              Some dates are more special than others...
            </p>

            <p className="text-[11px] sm:text-xs text-pink-100/70 font-medium mt-2 mb-4 tracking-wide">
              Enter the date our beautiful story began.
            </p>

            {/* 4 Premium PIN Indicators */}
            <div className="flex items-center justify-center gap-3.5 sm:gap-4 mb-3" aria-label="PIN progress">
              {[0, 1, 2, 3].map((slot) => {
                const isFilled = slot < pin.length;
                const isErr = status === 'error';

                return (
                  <motion.div
                    key={slot}
                    animate={
                      isErr
                        ? { scale: [1, 1.2, 0.9, 1], borderColor: '#fb7185' }
                        : isFilled
                        ? { scale: [0.85, 1.15, 1] }
                        : { scale: 1 }
                    }
                    transition={{ duration: 0.25 }}
                    className={`w-11 h-12 sm:w-12 sm:h-13 rounded-2xl flex items-center justify-center border transition-all duration-200 ${
                      isErr
                        ? 'bg-rose-500/25 border-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.65)]'
                        : isFilled
                        ? 'bg-gradient-to-br from-pink-500/35 to-amber-400/25 border-amber-300/70 shadow-[0_0_20px_rgba(255,42,141,0.55)]'
                        : 'bg-black/40 border-rose-300/25'
                    }`}
                  >
                    {isFilled ? (
                      <span className="text-base sm:text-lg drop-shadow-[0_0_8px_rgba(255,42,141,0.9)]">
                        💖
                      </span>
                    ) : (
                      <span className="w-2 h-2 rounded-full bg-rose-200/25" />
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Wrong Password Feedback (never uses alert) */}
            <div className="min-h-[24px] mb-3 flex items-center justify-center">
              <AnimatePresence mode="wait">
                {errorMsg && (
                  <motion.p
                    key={errorMsg}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xs sm:text-sm font-semibold text-amber-300 drop-shadow-[0_0_10px_rgba(245,208,97,0.4)]"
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
                  whileHover={{ scale: 1.05, y: -1 }}
                  whileTap={{ scale: 0.92, y: 3 }}
                  className="h-12 sm:h-14 rounded-2xl bg-gradient-to-b from-white/12 to-white/4 backdrop-blur-md border border-rose-300/25 hover:border-amber-300/60 text-white font-royal text-lg sm:text-xl font-semibold shadow-[0_6px_14px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.25)] hover:shadow-[0_0_22px_rgba(255,42,141,0.45),0_0_14px_rgba(245,208,97,0.3)] transition-colors cursor-pointer"
                >
                  {digit}
                </motion.button>
              ))}

              {/* Clear Button */}
              <motion.button
                type="button"
                onClick={handleClear}
                whileHover={{ scale: 1.05, y: -1 }}
                whileTap={{ scale: 0.92, y: 3 }}
                aria-label="Clear PIN"
                className="h-12 sm:h-14 rounded-2xl bg-gradient-to-b from-white/10 to-white/3 backdrop-blur-md border border-rose-300/20 hover:border-amber-300/50 text-rose-200/80 hover:text-white flex items-center justify-center gap-1 text-xs font-semibold tracking-wider uppercase shadow-[0_6px_14px_rgba(0,0,0,0.4)] hover:shadow-[0_0_18px_rgba(255,42,141,0.35)] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear</span>
              </motion.button>

              {/* 0 Digit */}
              <motion.button
                type="button"
                onClick={() => handleDigit('0')}
                whileHover={{ scale: 1.05, y: -1 }}
                whileTap={{ scale: 0.92, y: 3 }}
                className="h-12 sm:h-14 rounded-2xl bg-gradient-to-b from-white/12 to-white/4 backdrop-blur-md border border-rose-300/25 hover:border-amber-300/60 text-white font-royal text-lg sm:text-xl font-semibold shadow-[0_6px_14px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.25)] hover:shadow-[0_0_22px_rgba(255,42,141,0.45),0_0_14px_rgba(245,208,97,0.3)] transition-colors cursor-pointer"
              >
                0
              </motion.button>

              {/* Backspace Button */}
              <motion.button
                type="button"
                onClick={handleBackspace}
                whileHover={{ scale: 1.05, y: -1 }}
                whileTap={{ scale: 0.92, y: 3 }}
                aria-label="Backspace"
                className="h-12 sm:h-14 rounded-2xl bg-gradient-to-b from-white/10 to-white/3 backdrop-blur-md border border-rose-300/20 hover:border-amber-300/50 text-rose-200/80 hover:text-white flex items-center justify-center shadow-[0_6px_14px_rgba(0,0,0,0.4)] hover:shadow-[0_0_18px_rgba(255,42,141,0.35)] transition-colors cursor-pointer"
              >
                <Delete className="w-5 h-5" />
              </motion.button>
            </div>
          </>
        ) : (
          /* Unlocked Celebration Message */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="py-6 flex flex-col items-center"
          >
            <h2 className="font-cursive text-4xl sm:text-5xl text-neon-gold font-normal mb-2 leading-tight">
              You Remember Our Special Day! ❤️
            </h2>
            <p className="font-serif-title text-sm sm:text-base text-pink-100/95 tracking-wide">
              August 4, 2024 — The Beginning of Us.
            </p>
            <p className="mt-4 text-xs tracking-[0.25em] uppercase text-amber-200/80 animate-pulse">
              Unlocking Forever ✦
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};
