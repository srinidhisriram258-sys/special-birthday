import React, { useEffect, useRef, useState } from 'react';

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  isStar: boolean;
  rotation: number;
}

interface FlightState {
  x: number;
  y: number;
  angleDeg: number;
  scale: number;
}

/**
 * Delicate Neon-Pink & Gold-Outlined Butterfly SVG for the Intro Screen
 */
const MagicalIntroButterflySvg: React.FC<{ idSuffix: string; size?: number }> = ({
  idSuffix,
  size = 54,
}) => (
  <div
    style={{
      width: size,
      height: size,
      perspective: 600,
      filter:
        'drop-shadow(0 0 12px rgba(255, 42, 141, 0.85)) drop-shadow(0 0 24px rgba(255, 215, 0, 0.45))',
    }}
  >
    <svg viewBox="0 0 120 100" width={size} height={size} className="overflow-visible">
      <defs>
        <linearGradient id={`wingGrad-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff0f6" stopOpacity="0.95" />
          <stop offset="28%" stopColor="#ff4da6" stopOpacity="0.95" />
          <stop offset="68%" stopColor="#ff2a8d" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#9d4edd" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={`goldRim-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff3b0" />
          <stop offset="50%" stopColor="#ffd700" />
          <stop offset="100%" stopColor="#f4a261" />
        </linearGradient>
      </defs>

      {/* Body */}
      <ellipse cx="60" cy="52" rx="2.6" ry="18" fill="#fff5f9" />
      <circle cx="60" cy="32" r="3" fill="#ffd700" />

      {/* Delicate Antennas */}
      <path
        d="M 59 31 Q 52 17 43 14 M 61 31 Q 68 17 77 14"
        fill="none"
        stroke="#ffd700"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="43" cy="14" r="1.8" fill="#ffd700" />
      <circle cx="77" cy="14" r="1.8" fill="#ffd700" />

      {/* Left Wings */}
      <g className="butterfly-wing-left">
        <path
          d="M 58 45 C 45 14, 12 14, 6 33 C 2 50, 26 64, 58 53 Z"
          fill={`url(#wingGrad-${idSuffix})`}
          stroke={`url(#goldRim-${idSuffix})`}
          strokeWidth="1.8"
        />
        <path
          d="M 58 53 C 35 58, 16 74, 26 87 C 37 97, 54 78, 58 58 Z"
          fill={`url(#wingGrad-${idSuffix})`}
          stroke={`url(#goldRim-${idSuffix})`}
          strokeWidth="1.6"
        />
        {/* Purple & Gold Wing Highlights */}
        <ellipse cx="26" cy="37" rx="6" ry="4" fill="#e0aaff" opacity="0.45" />
        <circle cx="20" cy="33" r="2.2" fill="#fff" opacity="0.9" />
        <circle cx="34" cy="74" r="2.2" fill="#ffd700" opacity="0.85" />
      </g>

      {/* Right Wings */}
      <g className="butterfly-wing-right">
        <path
          d="M 62 45 C 75 14, 108 14, 114 33 C 118 50, 94 64, 62 53 Z"
          fill={`url(#wingGrad-${idSuffix})`}
          stroke={`url(#goldRim-${idSuffix})`}
          strokeWidth="1.8"
        />
        <path
          d="M 62 53 C 85 58, 104 74, 94 87 C 83 97, 66 78, 62 58 Z"
          fill={`url(#wingGrad-${idSuffix})`}
          stroke={`url(#goldRim-${idSuffix})`}
          strokeWidth="1.6"
        />
        {/* Purple & Gold Wing Highlights */}
        <ellipse cx="94" cy="37" rx="6" ry="4" fill="#e0aaff" opacity="0.45" />
        <circle cx="100" cy="33" r="2.2" fill="#fff" opacity="0.9" />
        <circle cx="86" cy="74" r="2.2" fill="#ffd700" opacity="0.85" />
      </g>
    </svg>
  </div>
);

const FLOATING_HEARTS = [
  { id: 1, left: '8%', size: 22, duration: 11, delay: 0, color: '#ff2a8d' },
  { id: 2, left: '18%', size: 16, duration: 14, delay: 2.5, color: '#ff70a6' },
  { id: 3, left: '84%', size: 24, duration: 12, delay: 1, color: '#ff2a8d' },
  { id: 4, left: '91%', size: 15, duration: 15, delay: 4, color: '#f4a6b6' },
  { id: 5, left: '28%', size: 14, duration: 13, delay: 5.5, color: '#c77dff' },
  { id: 6, left: '72%', size: 18, duration: 12.5, delay: 3.2, color: '#ff4da6' },
];

const TWINKLE_STARS = [
  { id: 1, top: '12%', left: '14%', color: '#ffd700', size: 14, delay: '0s' },
  { id: 2, top: '20%', left: '82%', color: '#ff70a6', size: 16, delay: '0.8s' },
  { id: 3, top: '76%', left: '12%', color: '#ff70a6', size: 13, delay: '1.5s' },
  { id: 4, top: '80%', left: '88%', color: '#ffd700', size: 15, delay: '0.4s' },
  { id: 5, top: '10%', left: '52%', color: '#ffd700', size: 11, delay: '1.9s' },
  { id: 6, top: '65%', left: '92%', color: '#e0aaff', size: 12, delay: '1.1s' },
];

export const IntroMagicBackdrop: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const b1Ref = useRef<HTMLDivElement | null>(null);
  const b2Ref = useRef<HTMLDivElement | null>(null);
  const b3Ref = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let isMobile = width < 640;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      isMobile = width < 640;
    };
    window.addEventListener('resize', handleResize);

    const particles: TrailParticle[] = [];
    const maxParticles = () => (isMobile ? 45 : 95);
    const trailColors = ['#ffd700', '#ffe680', '#ff2a8d', '#ff85c0', '#c77dff', '#ffffff'];

    const spawnTrail = (x: number, y: number, count: number) => {
      if (particles.length >= maxParticles()) return;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: x + (Math.random() - 0.5) * 18,
          y: y + (Math.random() - 0.5) * 18,
          vx: (Math.random() - 0.5) * 0.7,
          vy: Math.random() * 0.5 + 0.15,
          size: Math.random() * 2.6 + 1,
          alpha: 0.95,
          decay: Math.random() * 0.016 + 0.012,
          color: trailColors[Math.floor(Math.random() * trailColors.length)],
          isStar: Math.random() > 0.45,
          rotation: Math.random() * Math.PI,
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isMobile && Math.random() < 0.35) {
        spawnTrail(e.clientX, e.clientY, 1);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);

    let rafId = 0;
    let startTime = performance.now();
    let frameCount = 0;

    const computeFlight = (t: number, idx: number): FlightState => {
      if (idx === 0) {
        // Large rose-pink & gold butterfly sweeping upper sky
        const x = width * (0.5 + 0.36 * Math.sin(t * 0.42));
        const y = height * (0.2 + 0.1 * Math.sin(t * 0.84 + 0.6));
        const dx = 0.36 * 0.42 * Math.cos(t * 0.42) * width;
        const dy = 0.1 * 0.84 * Math.cos(t * 0.84 + 0.6) * height;
        const angleDeg = Math.max(-22, Math.min(22, (Math.atan2(dy, dx) * 180) / Math.PI * 0.25));
        return { x, y, angleDeg, scale: isMobile ? 0.85 : 1.05 };
      }
      if (idx === 1) {
        // Medium neon-pink & lavender butterfly gliding lower/side arc
        const x = width * (0.5 - 0.38 * Math.sin(t * 0.35 + 1.4));
        const y = height * (0.78 + 0.09 * Math.cos(t * 0.7 + 0.4));
        const dx = -0.38 * 0.35 * Math.cos(t * 0.35 + 1.4) * width;
        const dy = -0.09 * 0.7 * Math.sin(t * 0.7 + 0.4) * height;
        const angleDeg = Math.max(-22, Math.min(22, (Math.atan2(dy, dx) * 180) / Math.PI * 0.25));
        return { x, y, angleDeg, scale: isMobile ? 0.75 : 0.92 };
      }
      // Third delicate butterfly weaving around outer perimeter
      const x = width * (0.16 + 0.68 * ((Math.sin(t * 0.28 + 2.6) + 1) * 0.5));
      const y = height * (0.5 + 0.32 * Math.cos(t * 0.45 + 1.1));
      const angleDeg = 14 * Math.sin(t * 0.9);
      return { x, y, angleDeg, scale: isMobile ? 0.68 : 0.82 };
    };

    const drawFourPointStar = (
      context: CanvasRenderingContext2D,
      x: number,
      y: number,
      r: number,
      rot: number
    ) => {
      context.save();
      context.translate(x, y);
      context.rotate(rot);
      context.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        context.lineTo(Math.cos(a) * r * 1.8, Math.sin(a) * r * 1.8);
        context.lineTo(Math.cos(a + Math.PI / 4) * r * 0.45, Math.sin(a + Math.PI / 4) * r * 0.45);
      }
      context.closePath();
      context.fill();
      context.restore();
    };

    const animate = (now: number) => {
      const t = (now - startTime) / 1000;
      frameCount++;

      ctx.clearRect(0, 0, width, height);

      // Update butterfly DOM transforms directly for 60fps smoothness
      const refs = [b1Ref.current, b2Ref.current, b3Ref.current];
      refs.forEach((el, idx) => {
        const state = computeFlight(t, idx);
        if (el) {
          el.style.transform = `translate3d(${state.x}px, ${state.y}px, 0) translate(-50%, -50%) rotate(${state.angleDeg.toFixed(1)}deg) scale(${state.scale})`;
        }
        // Emit golden/pink trail particles every 2-3 frames
        if (frameCount % (isMobile ? 4 : 2) === 0) {
          spawnTrail(state.x, state.y, 1);
        }
      });

      // Render & update trail particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        p.rotation += 0.03;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;

        if (p.isStar) {
          drawFourPointStar(ctx, p.x, p.y, p.size, p.rotation);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [reducedMotion]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[5] overflow-hidden" aria-hidden="true">
      {/* Enhanced Soft Pink & Golden Radial Galaxy Glows */}
      <div
        className="absolute -top-24 -left-24 w-80 sm:w-[460px] h-80 sm:h-[460px] rounded-full blur-[110px] opacity-35"
        style={{ background: 'radial-gradient(circle, rgba(255,42,141,0.5) 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-24 -right-24 w-80 sm:w-[460px] h-80 sm:h-[460px] rounded-full blur-[110px] opacity-30"
        style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.45) 0%, rgba(255,215,0,0.18) 45%, transparent 75%)' }}
      />

      {/* Twinkling Pink & Golden Accent Stars */}
      {TWINKLE_STARS.map((star) => (
        <span
          key={star.id}
          className={`absolute select-none ${reducedMotion ? 'opacity-70' : 'animate-pulse'}`}
          style={{
            top: star.top,
            left: star.left,
            color: star.color,
            fontSize: `${star.size}px`,
            animationDelay: star.delay,
            textShadow: `0 0 12px ${star.color}`,
          }}
        >
          ✦
        </span>
      ))}

      {/* Glowing 3D Floating Hearts (CSS Keyframe Animation) */}
      <style>{`
        @keyframes introHeartRise {
          0% {
            transform: translateY(105vh) scale(0.7) rotate(-8deg);
            opacity: 0;
          }
          15% {
            opacity: 0.75;
          }
          50% {
            transform: translateY(50vh) scale(1.05) rotate(8deg);
            opacity: 0.85;
          }
          85% {
            opacity: 0.65;
          }
          100% {
            transform: translateY(-10vh) scale(0.85) rotate(-6deg);
            opacity: 0;
          }
        }
      `}</style>

      {!reducedMotion &&
        FLOATING_HEARTS.map((heart) => (
          <div
            key={heart.id}
            className="absolute top-0 select-none"
            style={{
              left: heart.left,
              animation: `introHeartRise ${heart.duration}s ease-in-out ${heart.delay}s infinite`,
            }}
          >
            <svg
              width={heart.size}
              height={heart.size}
              viewBox="0 0 24 24"
              style={{
                filter: `drop-shadow(0 0 10px ${heart.color}) drop-shadow(0 0 18px rgba(255,42,141,0.5))`,
              }}
            >
              <defs>
                <radialGradient id={`heart3d-${heart.id}`} cx="35%" cy="30%" r="65%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                  <stop offset="35%" stopColor={heart.color} />
                  <stop offset="100%" stopColor="#7b0d47" />
                </radialGradient>
              </defs>
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill={`url(#heart3d-${heart.id})`}
              />
            </svg>
          </div>
        ))}

      {/* Golden & Pink Magic Particle Trail Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* 3 Magical Flying Butterflies */}
      <div
        ref={b1Ref}
        className="absolute top-0 left-0 will-change-transform"
        style={reducedMotion ? { left: '18%', top: '20%' } : undefined}
      >
        <MagicalIntroButterflySvg idSuffix="hero1" size={62} />
      </div>

      <div
        ref={b2Ref}
        className="absolute top-0 left-0 will-change-transform"
        style={reducedMotion ? { left: '82%', top: '76%' } : undefined}
      >
        <MagicalIntroButterflySvg idSuffix="hero2" size={50} />
      </div>

      <div
        ref={b3Ref}
        className="absolute top-0 left-0 will-change-transform"
        style={reducedMotion ? { left: '80%', top: '22%' } : undefined}
      >
        <MagicalIntroButterflySvg idSuffix="hero3" size={44} />
      </div>
    </div>
  );
};
