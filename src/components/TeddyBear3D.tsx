import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pause, Play } from 'lucide-react';

interface MiniHeart {
  id: number;
  x: number;
  y: number;
}

const TEDDY_MESSAGES = [
  'En Hassini happy-ah irukkanum! ❤️',
  'Konjam sirichu paaru di! 🥹',
  'Unakku indha teddy oru chinna hug anuppudhu! 🧸',
];

export const TeddyBear3D: React.FC = () => {
  const [isBouncing, setIsBouncing] = useState<boolean>(false);
  const [isWaving, setIsWaving] = useState<boolean>(false);
  const [showBubble, setShowBubble] = useState<boolean>(false);
  const [msgIndex, setMsgIndex] = useState<number>(0);
  const [animPaused, setAnimPaused] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [hearts, setHearts] = useState<MiniHeart[]>([]);
  const [isBlinking, setIsBlinking] = useState<boolean>(false);

  const bubbleTimerRef = useRef<number | null>(null);
  const waveTimerRef = useRef<number | null>(null);
  const lastBubbleTimeRef = useRef<number>(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Natural blinking & occasional tiny wave
  useEffect(() => {
    if (animPaused || reducedMotion) return;

    const blinkInterval = window.setInterval(() => {
      setIsBlinking(true);
      window.setTimeout(() => setIsBlinking(false), 160);
    }, 3800);

    const idleWaveInterval = window.setInterval(() => {
      setIsWaving(true);
      window.setTimeout(() => setIsWaving(false), 900);
    }, 9500);

    return () => {
      clearInterval(blinkInterval);
      clearInterval(idleWaveInterval);
    };
  }, [animPaused, reducedMotion]);

  useEffect(() => {
    return () => {
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
      if (waveTimerRef.current) clearTimeout(waveTimerRef.current);
    };
  }, []);

  const spawnMiniHearts = () => {
    const batch: MiniHeart[] = [0, 1, 2].map((i) => ({
      id: Date.now() + i + Math.random(),
      x: (Math.random() - 0.5) * 48,
      y: -8 - Math.random() * 14,
    }));
    setHearts((prev) => [...prev.slice(-4), ...batch]);
    window.setTimeout(() => {
      setHearts((prev) => prev.filter((h) => !batch.some((b) => b.id === h.id)));
    }, 1050);
  };

  const handleTap = () => {
    setIsBouncing(true);
    setIsWaving(true);
    spawnMiniHearts();

    if (waveTimerRef.current) clearTimeout(waveTimerRef.current);
    waveTimerRef.current = window.setTimeout(() => {
      setIsBouncing(false);
      setIsWaving(false);
    }, 900);

    // Avoid repetitive speech bubbles on rapid taps (cooldown 3.5s)
    const now = Date.now();
    if (now - lastBubbleTimeRef.current > 3500) {
      lastBubbleTimeRef.current = now;
      setMsgIndex((prev) => (prev + 1) % TEDDY_MESSAGES.length);
      setShowBubble(true);
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
      bubbleTimerRef.current = window.setTimeout(() => {
        setShowBubble(false);
      }, 2800);
    }
  };

  const motionActive = !animPaused && !reducedMotion;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.85 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24, scale: 0.85 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-2 right-2 sm:bottom-5 sm:right-5 z-[18] flex flex-col items-end pointer-events-none select-none"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      {/* Speech Bubble */}
      <AnimatePresence>
        {showBubble && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.92 }}
            className="mb-1.5 mr-2 px-3 py-1.5 rounded-2xl rounded-br-sm bg-[#101014]/95 backdrop-blur-md border border-[#D4AF70]/55 text-[#F8F6F0] text-[11px] sm:text-xs font-medium shadow-[0_8px_24px_rgba(0,0,0,0.75)] whitespace-nowrap"
          >
            {TEDDY_MESSAGES[msgIndex]}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Teddy Bear Container (88px mobile, 144px desktop) */}
      <div className="relative group pointer-events-auto">
        {/* Subtle Animation Pause/Resume Toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setAnimPaused((p) => !p);
          }}
          className="absolute -top-1 -left-1 z-20 w-6 h-6 rounded-full bg-[#080E22]/80 border border-[#D8B18C]/40 text-[#D8B18C] flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
          title={animPaused ? 'Resume teddy animation' : 'Pause teddy animation'}
          aria-label={animPaused ? 'Resume teddy animation' : 'Pause teddy animation'}
        >
          {animPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
        </button>

        {/* Floating Mini Hearts */}
        <AnimatePresence>
          {hearts.map((h) => (
            <motion.span
              key={h.id}
              initial={{ opacity: 0, y: h.y, x: h.x, scale: 0.5 }}
              animate={{ opacity: [0, 1, 0], y: h.y - 45, scale: [0.6, 1.15, 0.85] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="absolute -top-2 left-1/2 pointer-events-none text-sm sm:text-base drop-shadow-[0_0_8px_rgba(232,62,145,0.85)]"
            >
              💖
            </motion.span>
          ))}
        </AnimatePresence>

        {/* Procedural 3D-Shaded Plush Teddy Bear */}
        <motion.button
          type="button"
          onClick={handleTap}
          animate={
            isBouncing && motionActive
              ? { y: [0, -14, 0, -6, 0], scale: [1, 1.06, 0.96, 1.02, 1] }
              : motionActive
              ? { y: [0, -3, 0] }
              : undefined
          }
          transition={
            isBouncing
              ? { duration: 0.65, ease: 'easeOut' }
              : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
          }
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          className="relative w-[72px] h-[72px] sm:w-[136px] sm:h-[136px] flex items-center justify-center cursor-pointer focus:outline-none"
          aria-label="Tap teddy bear for a hug"
          title="Tap me for a hug! 🧸"
        >
          <svg
            viewBox="0 0 160 165"
            className="w-full h-full overflow-visible"
            style={{
              filter:
                'drop-shadow(0 10px 18px rgba(8, 14, 34, 0.65)) drop-shadow(0 0 12px rgba(216, 177, 140, 0.25))',
            }}
          >
            <defs>
              {/* Soft Cream / Light Caramel Plush Gradients */}
              <radialGradient id="teddyFur" cx="38%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FFF5E8" />
                <stop offset="48%" stopColor="#EAC69E" />
                <stop offset="100%" stopColor="#C18D5B" />
              </radialGradient>
              <radialGradient id="teddySnout" cx="45%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FFFBF5" />
                <stop offset="100%" stopColor="#F2D7B6" />
              </radialGradient>
              <radialGradient id="teddyEarInner" cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor="#F7C2D4" />
                <stop offset="100%" stopColor="#E397B3" />
              </radialGradient>
              <radialGradient id="teddyHeart" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#F5A6C8" />
                <stop offset="55%" stopColor="#E83E91" />
                <stop offset="100%" stopColor="#8A1A50" />
              </radialGradient>
            </defs>

            {/* Ground Shadow */}
            <ellipse cx="80" cy="154" rx="40" ry="7" fill="rgba(8, 14, 34, 0.45)" />

            {/* Body */}
            <ellipse cx="80" cy="116" rx="34" ry="33" fill="url(#teddyFur)" />
            {/* Cream Belly */}
            <ellipse cx="80" cy="119" rx="21" ry="22" fill="url(#teddySnout)" opacity="0.92" />

            {/* Feet / Paws */}
            <g>
              <ellipse cx="56" cy="144" rx="14" ry="11" fill="url(#teddyFur)" />
              <ellipse cx="56" cy="145" rx="8" ry="6" fill="url(#teddyEarInner)" opacity="0.85" />
              <ellipse cx="104" cy="144" rx="14" ry="11" fill="url(#teddyFur)" />
              <ellipse cx="104" cy="145" rx="8" ry="6" fill="url(#teddyEarInner)" opacity="0.85" />
            </g>

            {/* Left Arm (waves gently) */}
            <motion.g
              animate={
                isWaving && motionActive
                  ? { rotate: [0, -28, 14, -24, 0] }
                  : motionActive
                  ? { rotate: [0, -4, 0] }
                  : undefined
              }
              transition={
                isWaving
                  ? { duration: 0.85, ease: 'easeInOut' }
                  : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
              }
              style={{ transformOrigin: '52px 104px' }}
            >
              <ellipse cx="43" cy="112" rx="12" ry="18" transform="rotate(24 43 112)" fill="url(#teddyFur)" />
            </motion.g>

            {/* Right Arm */}
            <ellipse cx="117" cy="112" rx="12" ry="18" transform="rotate(-24 117 112)" fill="url(#teddyFur)" />

            {/* Tiny Rose-Pink Heart Accessory on Chest */}
            <path
              d="M80 128 C78 126, 68 119, 68 112 C68 107.5, 71.5 104.5, 75.5 104.5 C77.8 104.5, 79.3 105.8, 80 107.4 C80.7 105.8, 82.2 104.5, 84.5 104.5 C88.5 104.5, 92 107.5, 92 112 C92 119, 82 126, 80 128 Z"
              fill="url(#teddyHeart)"
              stroke="#FFF4F7"
              strokeWidth="0.9"
            />

            {/* Head Group (subtle head tilt) */}
            <motion.g
              animate={
                motionActive
                  ? { rotate: [-2.5, 2.5, -2.5] }
                  : undefined
              }
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '80px 76px' }}
            >
              {/* Ears */}
              <circle cx="46" cy="36" r="16" fill="url(#teddyFur)" />
              <circle cx="46" cy="36" r="9.5" fill="url(#teddyEarInner)" />
              <circle cx="114" cy="36" r="16" fill="url(#teddyFur)" />
              <circle cx="114" cy="36" r="9.5" fill="url(#teddyEarInner)" />

              {/* Head */}
              <ellipse cx="80" cy="64" rx="38" ry="34" fill="url(#teddyFur)" />

              {/* Rosy Cheeks */}
              <ellipse cx="55" cy="70" rx="7" ry="4.5" fill="#F5A6C8" opacity="0.55" />
              <ellipse cx="105" cy="70" rx="7" ry="4.5" fill="#F5A6C8" opacity="0.55" />

              {/* Snout */}
              <ellipse cx="80" cy="73" rx="16" ry="12.5" fill="url(#teddySnout)" />

              {/* Shiny Eyes with Natural Blinking */}
              <g style={{ transformOrigin: '64px 58px', transform: isBlinking ? 'scaleY(0.12)' : 'scaleY(1)' }}>
                <circle cx="64" cy="58" r="5.5" fill="#1F1218" />
                <circle cx="66" cy="56" r="2" fill="#FFFFFF" />
                <circle cx="62.5" cy="60" r="0.9" fill="#FFFFFF" opacity="0.7" />
              </g>
              <g style={{ transformOrigin: '96px 58px', transform: isBlinking ? 'scaleY(0.12)' : 'scaleY(1)' }}>
                <circle cx="96" cy="58" r="5.5" fill="#1F1218" />
                <circle cx="98" cy="56" r="2" fill="#FFFFFF" />
                <circle cx="94.5" cy="60" r="0.9" fill="#FFFFFF" opacity="0.7" />
              </g>

              {/* Small Nose & Gentle Smile */}
              <ellipse cx="80" cy="68.5" rx="5.5" ry="3.8" fill="#4A2721" />
              <ellipse cx="78.5" cy="67.5" rx="1.8" ry="0.9" fill="#FFF4F7" opacity="0.5" />
              <path
                d="M 74 75 Q 80 80 86 75"
                fill="none"
                stroke="#5A332A"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </motion.g>
          </svg>
        </motion.button>
      </div>
    </motion.div>
  );
};
