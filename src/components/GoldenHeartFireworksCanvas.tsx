import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  isGrandHeart: boolean;
  color: string;
  trail: { x: number; y: number }[];
}

interface HeartSpark {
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

const FINALE_PALETTE = ['#D4AF70', '#E8C98B', '#C8CDD5', '#F8F6F0', '#E8A2B8'];

export const GoldenHeartFireworksCanvas: React.FC<{ active?: boolean }> = ({ active = true }) => {
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.innerWidth < 640;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const rockets: Rocket[] = [];
    const sparks: HeartSpark[] = [];

    const launchHeartRocket = (xRatio: number, targetYRatio: number, isGrandHeart: boolean) => {
      rockets.push({
        x: window.innerWidth * xRatio,
        y: window.innerHeight + 14,
        vx: (Math.random() - 0.5) * 0.9,
        vy: -(7.8 + Math.random() * 2.2),
        targetY: window.innerHeight * targetYRatio,
        isGrandHeart,
        color: isGrandHeart
          ? '#E8C98B'
          : FINALE_PALETTE[Math.floor(Math.random() * FINALE_PALETTE.length)],
        trail: [],
      });
    };

    const explodeHeart = (rocket: Rocket) => {
      const count = rocket.isGrandHeart ? (isMobile ? 64 : 96) : isMobile ? 36 : 52;
      const scale = rocket.isGrandHeart
        ? isMobile
          ? 0.25
          : 0.42
        : isMobile
          ? 0.14
          : 0.22;

      for (let i = 0; i < count; i++) {
        const t = (Math.PI * 2 * i) / count;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(
          13 * Math.cos(t) -
          5 * Math.cos(2 * t) -
          2 * Math.cos(3 * t) -
          Math.cos(4 * t)
        );
        const jitter = 0.94 + Math.random() * 0.12;
        sparks.push({
          x: rocket.x,
          y: rocket.y,
          vx: hx * scale * jitter,
          vy: hy * scale * jitter,
          alpha: 1,
          decay: rocket.isGrandHeart ? 0.0085 : 0.012 + Math.random() * 0.006,
          size: rocket.isGrandHeart ? (isMobile ? 2.1 : 2.6) : 1.7,
          color:
            i % 4 === 0
              ? '#F8F6F0'
              : i % 3 === 0
                ? '#C8CDD5'
                : i % 5 === 0
                  ? '#E8A2B8'
                  : '#E8C98B',
          trail: [],
        });
      }
    };

    // Grand central golden heart + staggered surrounding heart bursts
    const timers: number[] = [];
    timers.push(window.setTimeout(() => launchHeartRocket(0.5, 0.3, true), 120));
    timers.push(window.setTimeout(() => launchHeartRocket(0.22, 0.26, false), 420));
    timers.push(window.setTimeout(() => launchHeartRocket(0.78, 0.26, false), 680));

    const loopInterval = window.setInterval(() => {
      if (document.hidden || sparks.length > 260) return;
      const isGrand = Math.random() < 0.35;
      launchHeartRocket(
        isGrand ? 0.5 : 0.16 + Math.random() * 0.68,
        isGrand ? 0.28 : 0.18 + Math.random() * 0.28,
        isGrand
      );
    }, isMobile ? 2100 : 1600);

    let rafId = 0;
    const render = () => {
      ctx.fillStyle = 'rgba(7, 7, 7, 0.22)';
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 7) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy *= 0.992;

        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          ctx.globalAlpha = ((t + 1) / r.trail.length) * 0.7;
          ctx.fillStyle = r.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        ctx.fillStyle = '#F8F6F0';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.3, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy > -1.5) {
          explodeHeart(r);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 4) s.trail.shift();

        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.976;
        s.vy = s.vy * 0.976 + 0.036;
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        for (let t = 0; t < s.trail.length; t++) {
          const pt = s.trail[t];
          ctx.globalAlpha = Math.max(0, s.alpha * ((t + 1) / s.trail.length) * 0.45);
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, s.size * 0.6, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = window.requestAnimationFrame(render);
    };

    ctx.fillStyle = '#070707';
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      timers.forEach((id) => window.clearTimeout(id));
      window.clearInterval(loopInterval);
      window.removeEventListener('resize', resize);
    };
  }, [active, reducedMotion]);

  if (!active || reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[15]"
      aria-hidden="true"
    />
  );
};
