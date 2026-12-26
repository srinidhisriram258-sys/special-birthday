import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
}

interface AmbientGoldenFireworksProps {
  screenKey: number;
}

const GOLD_PALETTE = ['#D4AF70', '#E8C98B', '#C8CDD5', '#F8F6F0', '#E8A2B8'];

export const AmbientGoldenFireworks: React.FC<AmbientGoldenFireworksProps> = ({ screenKey }) => {
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spawnBurstRef = useRef<((cx: number, cy: number, kind: 'aerial' | 'heart' | 'starburst' | 'fountain') => void) | null>(null);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // Main persistent animation loop & continuous randomized timer (never cleared on screen navigation)
  useEffect(() => {
    if (reducedMotion || !tabVisible) return;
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

    const particles: BurstParticle[] = [];

    const spawnBurst = (
      cx: number,
      cy: number,
      kind: 'aerial' | 'heart' | 'starburst' | 'fountain'
    ) => {
      if (particles.length > (isMobile ? 160 : 240)) return;

      if (kind === 'heart') {
        const count = isMobile ? 28 : 42;
        const scale = isMobile ? 0.15 : 0.22;
        for (let i = 0; i < count; i++) {
          const t = (Math.PI * 2 * i) / count;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          particles.push({
            x: cx,
            y: cy,
            vx: hx * scale,
            vy: hy * scale,
            alpha: 0.94,
            decay: 0.013 + Math.random() * 0.007,
            size: 1.9,
            color: i % 2 === 0 ? '#E8C98B' : '#E8A2B8',
          });
        }
      } else if (kind === 'fountain') {
        const count = isMobile ? 20 : 30;
        for (let i = 0; i < count; i++) {
          const angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.75;
          const speed = 2.4 + Math.random() * (isMobile ? 2.8 : 4.0);
          particles.push({
            x: cx,
            y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 0.92,
            decay: 0.013 + Math.random() * 0.008,
            size: 1.6 + Math.random() * 1.1,
            color: i % 3 === 0 ? '#F8F6F0' : '#E8C98B',
          });
        }
      } else if (kind === 'starburst') {
        const count = isMobile ? 26 : 38;
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count;
          const speed = i % 2 === 0 ? 3.2 : 1.7;
          particles.push({
            x: cx,
            y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 0.92,
            decay: 0.014 + Math.random() * 0.008,
            size: i % 2 === 0 ? 2.0 : 1.3,
            color: i % 2 === 0 ? '#C8CDD5' : '#F8F6F0',
          });
        }
      } else {
        const count = isMobile ? 24 : 36;
        const baseColor = GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)];
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
          const speed = 1.2 + Math.random() * (isMobile ? 2.6 : 3.6);
          particles.push({
            x: cx,
            y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 0.9,
            decay: 0.013 + Math.random() * 0.009,
            size: 1.5 + Math.random() * 1.2,
            color: i % 4 === 0 ? '#F8F6F0' : baseColor,
          });
        }
      }
    };

    spawnBurstRef.current = spawnBurst;

    // Immediate opening bursts on mount so Screen 1 & reloads see fireworks right away
    const t1 = window.setTimeout(() => {
      spawnBurst(window.innerWidth * 0.22, window.innerHeight * 0.22, 'aerial');
    }, 150);
    const t2 = window.setTimeout(() => {
      spawnBurst(window.innerWidth * 0.78, window.innerHeight * 0.26, 'heart');
    }, 550);

    // Continuous randomized bursts across all 8 screens (1.1s - 1.9s intervals)
    let nextBurstTimer = 0;
    const kinds: ('aerial' | 'heart' | 'starburst' | 'fountain')[] = [
      'aerial',
      'starburst',
      'heart',
      'fountain',
    ];
    const scheduleNextBurst = () => {
      const delay = (isMobile ? 1400 : 1050) + Math.random() * 850;
      nextBurstTimer = window.setTimeout(() => {
        const kind = kinds[Math.floor(Math.random() * kinds.length)];
        const x = window.innerWidth * (0.1 + Math.random() * 0.8);
        const y =
          kind === 'fountain'
            ? window.innerHeight * (0.68 + Math.random() * 0.16)
            : window.innerHeight * (0.12 + Math.random() * 0.36);
        spawnBurst(x, y, kind);
        scheduleNextBurst();
      }, delay);
    };
    scheduleNextBurst();

    // Subtle celebratory burst on interactive pointerdown
    let lastTap = 0;
    const onPointerDown = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastTap < 380) return;
      lastTap = now;
      spawnBurst(e.clientX, e.clientY, Math.random() < 0.25 ? 'heart' : 'aerial');
    };
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.975;
        p.vy = p.vy * 0.975 + 0.032;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      spawnBurstRef.current = null;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(nextBurstTimer);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [reducedMotion, tabVisible]);

  // Fire subtle celebratory fireworks whenever entering each new screen (Screens 1-8)
  useEffect(() => {
    if (reducedMotion || !tabVisible || !spawnBurstRef.current) return;
    const s1 = window.setTimeout(() => {
      spawnBurstRef.current?.(window.innerWidth * 0.18, window.innerHeight * 0.22, 'aerial');
    }, 120);
    const s2 = window.setTimeout(() => {
      spawnBurstRef.current?.(window.innerWidth * 0.82, window.innerHeight * 0.24, 'starburst');
    }, 380);
    return () => {
      window.clearTimeout(s1);
      window.clearTimeout(s2);
    };
  }, [screenKey, reducedMotion, tabVisible]);

  if (reducedMotion || !tabVisible) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[6]"
      aria-hidden="true"
    />
  );
};
