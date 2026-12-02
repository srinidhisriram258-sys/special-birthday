import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  type: 'star' | 'petal' | 'heart' | 'glitter';
  color: string;
}

interface Spark {
  x: number;
  y: number;
  size: number;
  opacity: number;
  speedX: number;
  speedY: number;
  color: string;
}

export const StarfieldCanvas: React.FC<{ transparent?: boolean }> = ({ transparent = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });
  const transparentRef = useRef<boolean>(transparent);

  useEffect(() => {
    transparentRef.current = transparent;
  }, [transparent]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
      // Spawn mouse spark
      if (Math.random() < 0.4) {
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          size: Math.random() * 3 + 1,
          opacity: 1,
          speedX: (Math.random() - 0.5) * 1.5,
          speedY: (Math.random() - 0.5) * 1.5 - 0.5,
          color: Math.random() > 0.5 ? '#ff2a8d' : '#ffd700',
        });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Initial stars & floating petals
    const particlesCount = Math.min(140, Math.floor((width * height) / 9000));
    const particles: Particle[] = [];
    const sparks: Spark[] = [];

    const colors = ['#ffffff', '#ff94c2', '#fce7f3', '#f4a6b6', '#ffd700', '#d8b4fe'];

    for (let i = 0; i < particlesCount; i++) {
      const typeRand = Math.random();
      let type: Particle['type'] = 'star';
      if (typeRand > 0.85) type = 'heart';
      else if (typeRand > 0.65) type = 'petal';
      else if (typeRand > 0.55) type = 'glitter';

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: type === 'star' ? Math.random() * 2 + 0.8 : Math.random() * 6 + 4,
        speedY: type === 'star' ? (Math.random() - 0.5) * 0.1 : Math.random() * 0.6 + 0.2,
        speedX: (Math.random() - 0.5) * 0.4,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        opacity: Math.random() * 0.7 + 0.3,
        type,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let time = 0;

    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Deep Galaxy Gradients (skipped when transparent photo backdrop is active)
      if (!transparentRef.current) {
        const nebula = ctx.createRadialGradient(
          width * 0.5,
          height * 0.45,
          50,
          width * 0.5,
          height * 0.5,
          Math.max(width, height) * 0.85
        );
        nebula.addColorStop(0, 'rgba(46, 7, 30, 0.55)');
        nebula.addColorStop(0.4, 'rgba(28, 5, 20, 0.4)');
        nebula.addColorStop(0.75, 'rgba(15, 3, 14, 0.85)');
        nebula.addColorStop(1, '#090207');
        ctx.fillStyle = nebula;
        ctx.fillRect(0, 0, width, height);
      }

      // Subtle warm pink glow at bottom
      const bottomGlow = ctx.createRadialGradient(
        width * 0.5,
        height,
        10,
        width * 0.5,
        height,
        height * 0.6
      );
      bottomGlow.addColorStop(0, 'rgba(255, 42, 141, 0.12)');
      bottomGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = bottomGlow;
      ctx.fillRect(0, 0, width, height);

      // 2. Cursor Glow on Desktop
      if (mouseRef.current.active) {
        const cursorGrad = ctx.createRadialGradient(
          mouseRef.current.x,
          mouseRef.current.y,
          0,
          mouseRef.current.x,
          mouseRef.current.y,
          180
        );
        cursorGrad.addColorStop(0, 'rgba(255, 42, 141, 0.15)');
        cursorGrad.addColorStop(0.5, 'rgba(168, 85, 247, 0.05)');
        cursorGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = cursorGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // 3. Render and Update Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (p.type === 'star') {
          // Twinkle effect
          const twinkle = Math.sin(time * 2 + p.x) * 0.35 + 0.65;
          ctx.save();
          ctx.globalAlpha = p.opacity * twinkle;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();

          // Diamond 4-point sparkle on larger stars
          if (p.size > 2) {
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x - p.size * 2, p.y);
            ctx.lineTo(p.x + p.size * 2, p.y);
            ctx.moveTo(p.x, p.y - p.size * 2);
            ctx.lineTo(p.x, p.y + p.size * 2);
            ctx.stroke();
          }
          ctx.restore();
        } else if (p.type === 'heart') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = p.opacity * 0.65;
          ctx.fillStyle = p.color;

          // Draw heart path
          const s = p.size * 0.7;
          ctx.beginPath();
          ctx.moveTo(0, s * 0.3);
          ctx.bezierCurveTo(-s * 0.7, -s * 0.5, -s * 1.2, s * 0.3, 0, s * 1.1);
          ctx.bezierCurveTo(s * 1.2, s * 0.3, s * 0.7, -s * 0.5, 0, s * 0.3);
          ctx.fill();
          ctx.restore();

          p.y -= p.speedY * 0.7; // float gently upwards
          p.x += Math.sin(time + p.y * 0.01) * 0.4;
          p.rotation += p.rotationSpeed;
          if (p.y < -20) {
            p.y = height + 20;
            p.x = Math.random() * width;
          }
        } else if (p.type === 'petal') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = p.opacity * 0.6;
          ctx.fillStyle = '#ffb3c6';

          // Petal oval
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          p.y += p.speedY; // drift gently downward
          p.x += Math.sin(time + p.y * 0.02) * 0.6 + p.speedX;
          p.rotation += p.rotationSpeed;

          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width;
          }
        } else if (p.type === 'glitter') {
          const glitterAlpha = (Math.sin(time * 4 + p.y) + 1) * 0.5;
          ctx.save();
          ctx.globalAlpha = p.opacity * glitterAlpha;
          ctx.fillStyle = '#ffd700';
          ctx.fillRect(p.x, p.y, p.size * 0.8, p.size * 0.8);
          ctx.restore();
        }
      }

      // 4. Render Mouse Sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        ctx.save();
        ctx.globalAlpha = s.opacity;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        s.x += s.speedX;
        s.y += s.speedY;
        s.opacity -= 0.02;
        if (s.opacity <= 0) {
          sparks.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[2]"
      aria-hidden="true"
    />
  );
};
