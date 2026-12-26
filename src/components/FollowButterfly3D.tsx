import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const SECRET_MESSAGES = [
  'Happy Birthday, my Hassini! ❤️',
  'Nee sirichaale podhum, en ulagame bright aagidum! ✨',
  'Un koodave eppovum irukkanum, chellam! 🦋💛',
];

interface TrailDot {
  id: number;
  x: number;
  y: number;
  color: string;
}

const TRAIL_COLORS = ['#E8C98B', '#C8CDD5', '#E8A2B8', '#A855F7', '#60A5FA'];

export const FollowButterfly3D: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [tabVisible, setTabVisible] = useState(true);
  const [showMessage, setShowMessage] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);
  const [trail, setTrail] = useState<TrailDot[]>([]);

  const butterflyRef = useRef<HTMLButtonElement | null>(null);
  const targetRef = useRef({
    x: typeof window !== 'undefined' ? window.innerWidth * 0.78 : 260,
    y: typeof window !== 'undefined' ? window.innerHeight * 0.28 : 220,
  });
  const currentRef = useRef({ ...targetRef.current, angle: 0 });
  const lastTrailTimeRef = useRef(0);

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => {
    if (reducedMotion || !tabVisible) return;

    const onPointerMove = (e: PointerEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        targetRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches[0]) {
        targetRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });

    let rafId = 0;
    let phase = 0;

    const step = (now: number) => {
      phase += 0.04;
      const cur = currentRef.current;
      const tgt = targetRef.current;

      // Gentle curved flight easing + subtle hover orbit when idle
      const hoverX = Math.sin(phase) * 14;
      const hoverY = Math.cos(phase * 1.3) * 10;
      const dx = tgt.x + hoverX - cur.x;
      const dy = tgt.y + hoverY - cur.y;

      cur.x += dx * 0.075;
      cur.y += dy * 0.075;
      const targetAngle = Math.max(-24, Math.min(24, dx * 0.25));
      cur.angle += (targetAngle - cur.angle) * 0.12;

      if (butterflyRef.current) {
        butterflyRef.current.style.transform = `translate3d(${(cur.x - 22).toFixed(1)}px, ${(cur.y - 22).toFixed(1)}px, 0) rotate(${cur.angle.toFixed(1)}deg)`;
      }

      // Emit subtle particle trail when moving
      if (Math.hypot(dx, dy) > 18 && now - lastTrailTimeRef.current > 95) {
        lastTrailTimeRef.current = now;
        const dot: TrailDot = {
          id: now + Math.random(),
          x: cur.x,
          y: cur.y,
          color: TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)],
        };
        setTrail((prev) => [...prev.slice(-6), dot]);
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchstart', onTouchStart);
    };
  }, [reducedMotion, tabVisible]);

  if (reducedMotion || !tabVisible) return null;

  const handleTapButterfly = (e: React.MouseEvent) => {
    e.stopPropagation();
    setMsgIndex((i) => (i + 1) % SECRET_MESSAGES.length);
    setShowMessage(true);
    window.setTimeout(() => setShowMessage(false), 3200);
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-[35] overflow-hidden">
      {/* Colourful Glowing Particle Trail */}
      {trail.map((d) => (
        <motion.span
          key={d.id}
          initial={{ opacity: 0.9, scale: 1 }}
          animate={{ opacity: 0, scale: 0.2, y: -12 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          style={{
            left: d.x,
            top: d.y,
            color: d.color,
            textShadow: `0 0 8px ${d.color}`,
          }}
          className="fixed -translate-x-1/2 -translate-y-1/2 text-[10px] pointer-events-none select-none"
        >
          ✦
        </motion.span>
      ))}

      {/* Interactive 3D Colourful Follow Butterfly */}
      <button
        ref={butterflyRef}
        type="button"
        onClick={handleTapButterfly}
        className="fixed top-0 left-0 w-11 h-11 flex items-center justify-center pointer-events-auto cursor-pointer focus:outline-none touch-manipulation"
        aria-label="Follow butterfly — tap for a secret message"
        title="Tap the butterfly ✨"
        style={{
          filter:
            'drop-shadow(0 0 10px rgba(232, 201, 139, 0.85)) drop-shadow(0 0 14px rgba(168, 85, 247, 0.55))',
        }}
      >
        <svg width="38" height="38" viewBox="0 0 40 40" className="overflow-visible">
          <defs>
            <linearGradient id="followWingL" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E8C98B" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#E8A2B8" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#A855F7" stopOpacity="0.82" />
            </linearGradient>
            <linearGradient id="followWingR" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#C8CDD5" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#D4AF70" stopOpacity="0.88" />
            </linearGradient>
          </defs>
          <g className="butterfly-wing-left">
            <path
              d="M20 20 C12 7, 2 8, 4 19 C5 24, 12 24, 20 21 Z"
              fill="url(#followWingL)"
              stroke="#F8F6F0"
              strokeWidth="0.7"
            />
            <path
              d="M20 21 C14 23, 7 29, 10 33 C14 36, 18 30, 20 22 Z"
              fill="#E8C98B"
              fillOpacity="0.85"
              stroke="#F8F6F0"
              strokeWidth="0.5"
            />
          </g>
          <g className="butterfly-wing-right">
            <path
              d="M20 20 C28 7, 38 8, 36 19 C35 24, 28 24, 20 21 Z"
              fill="url(#followWingR)"
              stroke="#F8F6F0"
              strokeWidth="0.7"
            />
            <path
              d="M20 21 C26 23, 33 29, 30 33 C26 36, 22 30, 20 22 Z"
              fill="#C8CDD5"
              fillOpacity="0.85"
              stroke="#F8F6F0"
              strokeWidth="0.5"
            />
          </g>
          <ellipse cx="20" cy="21" rx="1.2" ry="6.2" fill="#F8F6F0" />
        </svg>
      </button>

      {/* Secret Birthday Toast */}
      <AnimatePresence>
        {showMessage && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.92 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[160] px-4 py-2 rounded-full bg-[#101014]/92 backdrop-blur-md border border-[#E8C98B]/60 text-[#F8F6F0] font-handwriting text-lg sm:text-xl shadow-[0_0_24px_rgba(212,175,112,0.5)] whitespace-nowrap"
          >
            {SECRET_MESSAGES[msgIndex]}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
