import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Delete, RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { ButterflySvg } from './FloatingButterflies';
import { fireHeartConfetti } from '../utils/confetti';

interface LockScreenProps {
  onUnlock: () => void;
  onPinSuccess?: () => void;
}

const SECRET_PIN = '0408';

const DIGIT_ACCENTS: Record<string, string> = {
  '1': 'border-[#E8C98B]/55 hover:shadow-[0_0_20px_rgba(232,201,139,0.55)]',
  '2': 'border-[#E8A2B8]/55 hover:shadow-[0_0_20px_rgba(232,162,184,0.55)]',
  '3': 'border-[#C8CDD5]/55 hover:shadow-[0_0_20px_rgba(200,205,213,0.55)]',
  '4': 'border-[#A855F7]/55 hover:shadow-[0_0_20px_rgba(168,85,247,0.55)]',
  '5': 'border-[#60A5FA]/55 hover:shadow-[0_0_20px_rgba(96,165,250,0.55)]',
  '6': 'border-[#D4AF70]/55 hover:shadow-[0_0_20px_rgba(212,175,112,0.55)]',
  '7': 'border-[#F472B6]/55 hover:shadow-[0_0_20px_rgba(244,114,182,0.55)]',
  '8': 'border-[#E8C98B]/60 hover:shadow-[0_0_20px_rgba(232,201,139,0.6)]',
  '9': 'border-[#C084FC]/55 hover:shadow-[0_0_20px_rgba(192,132,252,0.55)]',
  '0': 'border-[#F8F6F0]/55 hover:shadow-[0_0_20px_rgba(248,246,240,0.55)]',
};

export const LockScreen: React.FC<LockScreenProps> = ({ onUnlock, onPinSuccess }) => {
  const [pin, setPin] = useState<string>('');
  const [status, setStatus] = useState<'locked' | 'error' | 'unlocking'>('locked');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);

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
        setStatus('unlocking');
        // Trigger audio synchronously inside user gesture
        onPinSuccess?.();
        if (!reducedMotion) {
          fireHeartConfetti();
        }
        window.setTimeout(() => {
          onUnlock();
        }, reducedMotion ? 120 : 520);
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

  const playCracklingTone = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880 + Math.random() * 240, ctx.currentTime);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.09);
    } catch {
      // ignore audio context errors
    }
  }, [soundEnabled]);

  const handleDigit = useCallback(
    (digit: string) => {
      if (unlockedRef.current || status === 'error') return;
      if (pin.length >= 4) return;
      playCracklingTone();
      setErrorMsg('');
      const next = pin + digit;
      setPin(next);
      if (next.length === 4) {
        evaluatePin(next);
      }
    },
    [evaluatePin, pin, playCracklingTone, status]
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

      {/* Main 3D Parallax Glassmorphic Lock Card + Two Giant 3D Heart Royal Doors */}
      <div ref={cardRef} className="relative z-20 max-w-md w-full transition-transform duration-150 ease-out" style={{ perspective: 1200 }}>
        {/* Left & Right 3D Royal Doors with Champagne-Gold Borders & Platinum Filigree */}
        <motion.div
          animate={status === 'unlocking' && !reducedMotion ? { rotateY: -108, opacity: 0.15 } : { rotateY: 0, opacity: 0.35 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'left center' }}
          className="hidden sm:block absolute inset-y-4 -left-3 w-1/2 rounded-l-3xl border-l-2 border-y border-[#D4AF70]/55 bg-gradient-to-r from-[#14110C]/80 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <motion.div
          animate={status === 'unlocking' && !reducedMotion ? { rotateY: 108, opacity: 0.15 } : { rotateY: 0, opacity: 0.35 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'right center' }}
          className="hidden sm:block absolute inset-y-4 -right-3 w-1/2 rounded-r-3xl border-r-2 border-y border-[#D4AF70]/55 bg-gradient-to-l from-[#14110C]/80 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <motion.div
          animate={{
            x: status === 'error' && !reducedMotion ? [0, -10, 10, -8, 8, -4, 4, 0] : 0,
          }}
          transition={{ duration: 0.4 }}
          className="relative w-full p-6 sm:p-8 rounded-3xl glass-panel-glow border border-[#D4AF70]/50 shadow-[0_22px_65px_rgba(0,0,0,0.85)] flex flex-col items-center"
        >
          {/* Optional Key Sound Toggle */}
          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-[#101014]/80 border border-[#C8CDD5]/30 text-[#C8CDD5] hover:text-[#E8C98B] cursor-pointer"
            title={soundEnabled ? 'Mute key sound' : 'Enable key sparkle sound'}
            aria-label={soundEnabled ? 'Mute key sound' : 'Enable key sparkle sound'}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>
          {/* 3D Floating Heart with Rotating Gold/Platinum Rings & Two Separating Heart Doors */}
          <motion.div
            animate={
              status === 'unlocking' && !reducedMotion
                ? { scale: 1.14, rotateY: 18 }
                : reducedMotion
                  ? undefined
                  : { y: [-4, 4, -4] }
            }
            transition={
              status === 'unlocking'
                ? { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
                : { duration: 3.5, repeat: Infinity, ease: 'easeInOut' }
            }
            className="relative mb-3 flex items-center justify-center"
            style={{
              filter:
                'drop-shadow(0 0 20px rgba(212, 175, 112, 0.55)) drop-shadow(0 0 12px rgba(200, 205, 213, 0.35))',
            }}
          >
            {/* Rotating Outer Gold & Platinum Rings */}
            {!reducedMotion && (
              <>
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                  className="absolute w-28 h-28 sm:w-32 sm:h-32 rounded-full border border-dashed border-[#D4AF70]/55 pointer-events-none"
                />
                <motion.span
                  animate={{ rotate: -360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                  className="absolute w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-[#C8CDD5]/40 pointer-events-none"
                />
              </>
            )}

            <svg viewBox="0 0 140 130" className="w-22 h-22 sm:w-26 sm:h-26 overflow-visible">
              <defs>
                <radialGradient id="lockHeartGrad" cx="35%" cy="28%" r="72%">
                  <stop offset="0%" stopColor="#F3DCAA" />
                  <stop offset="32%" stopColor="#D4AF70" />
                  <stop offset="72%" stopColor="#3B2F1E" />
                  <stop offset="100%" stopColor="#070707" />
                </radialGradient>
                <linearGradient id="roseGoldRim" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F8F6F0" />
                  <stop offset="45%" stopColor="#E8C98B" />
                  <stop offset="100%" stopColor="#C8CDD5" />
                </linearGradient>
                <linearGradient id="goldPadlock" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F8F6F0" />
                  <stop offset="50%" stopColor="#E8C98B" />
                  <stop offset="100%" stopColor="#A67F3C" />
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
                <motion.path
                  d="M 8 20 V 12 A 11 11 0 0 1 30 12 V 20"
                  fill="none"
                  stroke="url(#goldPadlock)"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  animate={status === 'unlocking' ? { y: -7, rotate: -18 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.35 }}
                  style={{ transformOrigin: '8px 20px' }}
                />
                <rect
                  x="3"
                  y="19"
                  width="32"
                  height="25"
                  rx="6"
                  fill="url(#goldPadlock)"
                  stroke="#F8F6F0"
                  strokeWidth="1.1"
                />
                <circle cx="19" cy="29" r="3" fill="#070707" />
                <path d="M 17.5 31 L 20.5 31 L 21.5 38 L 16.5 38 Z" fill="#070707" />
              </g>
            </svg>

            {/* Two Separating Heart Doors + Emerging Golden Light on Unlock */}
            {status === 'unlocking' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: [0, 1, 0.9], scale: [0.6, 1.45, 1.8] }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 rounded-full bg-radial from-[#F3DCAA]/80 via-[#D4AF70]/40 to-transparent pointer-events-none"
              />
            )}
          </motion.div>

          {/* Locked Title & Instructions */}
          <div className="mb-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#101014]/85 border border-[#D4AF70]/45 text-[10px] sm:text-xs font-semibold tracking-[0.2em] text-[#E8C98B] uppercase">
            <Sparkles className="w-3 h-3 text-[#C8CDD5]" />
            <span>Private Royal Lock</span>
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

          {/* Small Golden Heart Lock Badge Above PIN Slots */}
          <div className="mb-2 inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#E8C98B]/90 uppercase">
            <span className="text-xs drop-shadow-[0_0_8px_rgba(212,175,112,0.8)]">💛</span>
            <span>Enter 4-Digit Secret</span>
          </div>

          {/* 4 Luxury Circular 3D Glass PIN Slots with Individual Digit Animations */}
          <div className="flex items-center justify-center gap-3.5 sm:gap-4 mb-3" aria-label="PIN progress">
            {[0, 1, 2, 3].map((slot) => {
              const isFilled = slot < pin.length;
              const isJustEntered = slot === pin.length - 1 && status === 'locked';
              const isUnlocking = status === 'unlocking';
              const isErr = status === 'error';

              return (
                <motion.div
                  key={slot}
                  animate={
                    isUnlocking && !reducedMotion
                      ? { scale: [1, 1.18, 1.08], y: [0, -5, 0] }
                      : isJustEntered && !reducedMotion
                        ? { scale: [0.85, 1.18, 1.04], y: [0, -6, 0] }
                        : { scale: 1, y: 0 }
                  }
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center border-2 transition-all duration-200 overflow-visible ${
                    isErr
                      ? 'bg-[#2A0E16]/85 border-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.65),inset_0_4px_10px_rgba(0,0,0,0.8)]'
                      : isUnlocking
                        ? 'bg-gradient-to-br from-[#F3DCAA]/40 via-[#D4AF70]/30 to-[#070707] border-[#F8F6F0] shadow-[0_0_28px_rgba(232,201,139,0.95),inset_0_1px_2px_rgba(248,246,240,0.6)]'
                        : isFilled
                          ? 'bg-gradient-to-br from-[#E8C98B]/30 via-[#101014]/85 to-[#070707] border-[#E8C98B] shadow-[0_0_20px_rgba(212,175,112,0.6),inset_0_1px_2px_rgba(200,205,213,0.45),inset_0_4px_10px_rgba(0,0,0,0.85)]'
                          : 'bg-[#070707]/85 border-[#D4AF70]/40 shadow-[inset_0_4px_10px_rgba(0,0,0,0.9),inset_0_1px_1px_rgba(200,205,213,0.22)]'
                  }`}
                >
                  {/* Platinum-White Shimmer Ring on Active Slot */}
                  {(isJustEntered || isUnlocking) && !reducedMotion && (
                    <motion.span
                      key={`pulse-${slot}-${pin.length}-${status}`}
                      initial={{ scale: 0.75, opacity: 0.9 }}
                      animate={{ scale: 1.55, opacity: 0 }}
                      transition={{ duration: 0.55, ease: 'easeOut' }}
                      className="absolute inset-0 rounded-full border border-[#F8F6F0]/80 pointer-events-none"
                    />
                  )}

                  {/* Tiny Heart-Shaped Sparkles Bursting Around Just-Entered Slot */}
                  {(isJustEntered || isUnlocking) && !reducedMotion && (
                    <>
                      <motion.span
                        key={`sp1-${slot}-${pin.length}-${status}`}
                        initial={{ opacity: 1, y: 0, x: 0, scale: 0.6 }}
                        animate={{ opacity: 0, y: -22, x: -12, scale: 1 }}
                        transition={{ duration: 0.55 }}
                        className="absolute -top-1 text-[10px] pointer-events-none"
                      >
                        💛
                      </motion.span>
                      <motion.span
                        key={`sp2-${slot}-${pin.length}-${status}`}
                        initial={{ opacity: 1, y: 0, x: 0, scale: 0.6 }}
                        animate={{ opacity: 0, y: -20, x: 14, scale: 1 }}
                        transition={{ duration: 0.55, delay: 0.05 }}
                        className="absolute -top-1 text-[10px] text-[#F8F6F0] pointer-events-none"
                      >
                        ✦
                      </motion.span>
                    </>
                  )}

                  {isFilled ? (
                    <motion.span
                      key={`dot-${slot}-${isFilled}`}
                      initial={reducedMotion ? undefined : { scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.22 }}
                      className="text-base sm:text-lg drop-shadow-[0_0_8px_rgba(232,201,139,0.85)]"
                    >
                      💛
                    </motion.span>
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-[#C8CDD5]/35" />
                  )}
                </motion.div>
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

          {/* Custom 3D Royal Gold & Platinum Numeric Keypad with Individual Digit Glows */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 w-full max-w-[270px] sm:max-w-[290px]">
            {keypadDigits.map((digit) => (
              <motion.button
                key={digit}
                type="button"
                onClick={() => handleDigit(digit)}
                whileTap={{ scale: 0.92, y: 2 }}
                className={`h-12 sm:h-14 rounded-2xl bg-gradient-to-b from-[#1A1A22]/90 to-[#070707]/95 border text-[#F8F6F0] font-royal text-lg sm:text-xl font-semibold shadow-[0_6px_14px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(200,205,213,0.2)] transition-all cursor-pointer touch-manipulation ${DIGIT_ACCENTS[digit] || 'border-[#D4AF70]/40'}`}
              >
                {digit}
              </motion.button>
            ))}

            <motion.button
              type="button"
              onClick={handleClear}
              whileTap={{ scale: 0.92, y: 2 }}
              aria-label="Clear PIN"
              className="h-12 sm:h-14 rounded-2xl bg-gradient-to-b from-[#1A1A22]/85 to-[#070707]/95 border border-[#C8CDD5]/35 hover:border-[#E8C98B] text-[#C8CDD5] hover:text-[#E8C98B] flex items-center justify-center gap-1 text-xs font-semibold tracking-wider uppercase shadow-[0_6px_14px_rgba(0,0,0,0.65)] transition-colors cursor-pointer touch-manipulation"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => handleDigit('0')}
              whileTap={{ scale: 0.92, y: 2 }}
              className="h-12 sm:h-14 rounded-2xl bg-gradient-to-b from-[#1A1A22]/90 to-[#070707]/95 border border-[#D4AF70]/40 hover:border-[#E8C98B] text-[#F8F6F0] font-royal text-lg sm:text-xl font-semibold shadow-[0_6px_14px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(200,205,213,0.2)] hover:shadow-[0_0_18px_rgba(212,175,112,0.45)] transition-colors cursor-pointer touch-manipulation"
            >
              0
            </motion.button>

            <motion.button
              type="button"
              onClick={handleBackspace}
              whileTap={{ scale: 0.92, y: 2 }}
              aria-label="Backspace"
              className="h-12 sm:h-14 rounded-2xl bg-gradient-to-b from-[#1A1A22]/85 to-[#070707]/95 border border-[#C8CDD5]/35 hover:border-[#E8C98B] text-[#C8CDD5] hover:text-[#E8C98B] flex items-center justify-center shadow-[0_6px_14px_rgba(0,0,0,0.65)] transition-colors cursor-pointer touch-manipulation"
            >
              <Delete className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
