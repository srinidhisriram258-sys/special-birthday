import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import { MetallicConfetti } from './MetallicConfetti';
import { LuxuryButterflies } from './LuxuryButterflies';

interface PinUnlockFireworksProps {
  onComplete: () => void;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  isHeart: boolean;
  trail: { x: number; y: number }[];
  exploded: boolean;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  trail: { x: number; y: number }[];
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
}

const PALETTE = [
  '#D4AF70', // Champagne Gold
  '#E8C98B', // Metallic Gold
  '#C8CDD5', // Platinum Silver
  '#F8F6F0', // Diamond White
  '#E8A2B8', // Soft Rose Gold
];

export const PinUnlockFireworks: React.FC<PinUnlockFireworksProps> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const completedRef = useRef(false);
  const reducedMotion = useReducedMotion();

  const finishSafely = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  useEffect(() => {
    const durationMs = reducedMotion ? 2200 : 3900;
    const doneTimer = window.setTimeout(finishSafely, durationMs);
    return () => window.clearTimeout(doneTimer);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.innerWidth < 640;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const w = () => window.innerWidth;
    const h = () => window.innerHeight;

    // Subtle twinkling stars
    const stars: Star[] = Array.from({ length: isMobile ? 36 : 65 }, () => ({
      x: Math.random() * w(),
      y: Math.random() * h() * 0.78,
      r: 0.7 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      speed: 0.02 + Math.random() * 0.03,
    }));

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];

    const launchRocket = (xRatio: number, targetYRatio: number, isHeart: boolean, color?: string) => {
      const startX = w() * xRatio;
      const startY = h() + 12;
      const targetY = h() * targetYRatio;
      const chosenColor = color || PALETTE[Math.floor(Math.random() * PALETTE.length)];
      const speedY = -(7.6 + Math.random() * 2.4);
      rockets.push({
        x: startX,
        y: startY,
        vx: (Math.random() - 0.5) * 1.2,
        vy: speedY,
        targetY,
        color: chosenColor,
        isHeart,
        trail: [],
        exploded: false,
      });
    };

    const explodeRocket = (rocket: Rocket) => {
      const count = isMobile ? (rocket.isHeart ? 48 : 44) : rocket.isHeart ? 76 : 68;
      if (rocket.isHeart) {
        const scale = isMobile ? 0.22 : 0.31;
        for (let i = 0; i < count; i++) {
          const t = (Math.PI * 2 * i) / count;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          const jitter = 0.92 + Math.random() * 0.16;
          sparks.push({
            x: rocket.x,
            y: rocket.y,
            vx: hx * scale * jitter,
            vy: hy * scale * jitter,
            alpha: 1,
            decay: 0.011 + Math.random() * 0.008,
            size: isMobile ? 2.1 : 2.5,
            color: i % 3 === 0 ? '#FDE68A' : i % 2 === 0 ? '#E83E91' : '#FFF4F7',
            trail: [],
          });
        }
      } else {
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
          const speed = 1.6 + Math.random() * (isMobile ? 3.8 : 5.2);
          const sparkColor =
            i % 5 === 0
              ? '#FFF4F7'
              : i % 3 === 0
                ? PALETTE[Math.floor(Math.random() * PALETTE.length)]
                : rocket.color;
          sparks.push({
            x: rocket.x,
            y: rocket.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.012 + Math.random() * 0.01,
            size: 1.6 + Math.random() * 1.6,
            color: sparkColor,
            trail: [],
          });
        }
      }
    };

    // Staggered launches from bottom upward
    const launchSchedule: number[] = [];
    const scheduleLaunch = (delay: number, xRatio: number, targetYRatio: number, isHeart: boolean, color?: string) => {
      const id = window.setTimeout(() => launchRocket(xRatio, targetYRatio, isHeart, color), delay);
      launchSchedule.push(id);
    };

    scheduleLaunch(60, 0.25, 0.34, false, '#E83E91');
    scheduleLaunch(220, 0.75, 0.32, false, '#60A5FA');
    scheduleLaunch(450, 0.5, 0.26, true, '#E83E91'); // Center glowing heart firework
    scheduleLaunch(780, 0.18, 0.42, false, '#A855F7');
    scheduleLaunch(960, 0.82, 0.40, false, '#D8B18C');
    scheduleLaunch(1300, 0.36, 0.28, true, '#F5A6C8'); // Second heart firework
    scheduleLaunch(1620, 0.65, 0.29, false, '#FDE68A');
    scheduleLaunch(2050, 0.5, 0.24, true, '#E83E91'); // Grand heart burst
    scheduleLaunch(2350, 0.26, 0.36, false, '#60A5FA');
    scheduleLaunch(2550, 0.74, 0.36, false, '#A855F7');

    let rafId = 0;
    const render = () => {
      // Soft trail fade over dark midnight canvas
      ctx.fillStyle = 'rgba(8, 14, 34, 0.22)';
      ctx.fillRect(0, 0, w(), h());

      // Twinkling stars
      for (const s of stars) {
        s.phase += s.speed;
        const opacity = 0.28 + 0.52 * Math.abs(Math.sin(s.phase));
        ctx.fillStyle = `rgba(255, 244, 247, ${opacity.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Rockets rising from bottom
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 7) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy *= 0.992;

        // Draw glitter rocket trail
        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          const ratio = (t + 1) / r.trail.length;
          ctx.fillStyle = r.color;
          ctx.globalAlpha = ratio * 0.75;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2 * ratio, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        ctx.fillStyle = '#FFF4F7';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy > -1.5) {
          explodeRocket(r);
          rockets.splice(i, 1);
        }
      }

      // Sparks & glitter trails
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.trail.push({ x: sp.x, y: sp.y });
        if (sp.trail.length > 5) sp.trail.shift();

        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.975;
        sp.vy = sp.vy * 0.975 + 0.048; // gentle gravity
        sp.alpha -= sp.decay;

        if (sp.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        // Glitter trail
        for (let t = 0; t < sp.trail.length; t++) {
          const pt = sp.trail[t];
          ctx.fillStyle = sp.color;
          ctx.globalAlpha = Math.max(0, sp.alpha * ((t + 1) / sp.trail.length) * 0.45);
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, sp.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }

        // Core spark
        ctx.fillStyle = sp.color;
        ctx.globalAlpha = Math.max(0, sp.alpha);
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = window.requestAnimationFrame(render);
    };

    // Initial clear
    ctx.fillStyle = '#080E22';
    ctx.fillRect(0, 0, w(), h());
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      launchSchedule.forEach((id) => window.clearTimeout(id));
    };
  }, [reducedMotion]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="fixed inset-0 z-[95] bg-[#070707] flex flex-col items-center justify-center px-5 text-center overflow-hidden"
    >
      {/* Ambient Champagne Gold & Platinum Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(212, 175, 112, 0.18) 0%, rgba(200, 205, 213, 0.08) 38%, rgba(7, 7, 7, 0.92) 78%)',
        }}
      />

      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Gold & Silver Metallic Confetti + Butterflies */}
      <MetallicConfetti boosted={true} zIndexClass="z-[4]" />
      <LuxuryButterflies zIndexClass="z-[5]" />

      {/* Tanglish Welcome Message Overlay */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-xl px-6 py-7 sm:px-10 sm:py-9 rounded-3xl glass-panel-glow border border-[#D4AF70]/55 shadow-[0_0_65px_rgba(212,175,112,0.28)] flex flex-col items-center"
      >
        <div className="mb-3 inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#101014]/85 border border-[#D4AF70]/50 text-[11px] sm:text-xs font-semibold tracking-[0.2em] text-[#E8C98B] uppercase">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF70]" />
          <span>Royal Surprise Unlocked</span>
          <Heart className="w-3.5 h-3.5 text-[#E8A2B8] fill-[#E8A2B8]" />
        </div>

        <h2 className="font-handwriting text-3xl sm:text-5xl text-[#F8F6F0] leading-snug drop-shadow-[0_0_24px_rgba(212,175,112,0.65)]">
          Unakkaga oru chinna surprise ready-ah irukku di, Hassini! ❤️
        </h2>

        <button
          type="button"
          onClick={finishSafely}
          className="mt-6 px-6 py-2.5 rounded-full btn-platinum-silver text-[11px] font-semibold tracking-[0.18em] uppercase cursor-pointer"
        >
          Ulla Po ✨
        </button>
      </motion.div>
    </motion.div>
  );
};
