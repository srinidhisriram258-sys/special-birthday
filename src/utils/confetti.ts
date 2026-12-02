import confetti from 'canvas-confetti';

/**
 * Triggers a heart-shaped and romantic petal confetti burst
 */
export function fireHeartConfetti() {
  const count = 40;
  const defaults = {
    origin: { y: 0.7 },
    spread: 360,
    ticks: 100,
    gravity: 0.8,
    decay: 0.94,
    startVelocity: 30,
    shapes: ['circle' as const],
    colors: ['#ff2a8d', '#f4a6b6', '#ff70a6', '#ffffff', '#ffd700'],
  };

  confetti({
    ...defaults,
    particleCount: Math.floor(count * 0.6),
    scalar: 1.2,
  });

  confetti({
    ...defaults,
    particleCount: Math.floor(count * 0.4),
    scalar: 0.75,
  });
}

/**
 * Triggers a grand multi-cannon birthday celebration blast
 */
export function fireGrandCelebration() {
  const duration = 3.5 * 1000;
  const animationEnd = Date.now() + duration;
  const colors = ['#ff2a8d', '#ffd700', '#9d4edd', '#ff85a1', '#ffffff', '#f72585'];

  const interval: ReturnType<typeof setInterval> = setInterval(() => {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);

    // Left cannon
    confetti({
      particleCount,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.8 },
      colors,
    });

    // Right cannon
    confetti({
      particleCount,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.8 },
      colors,
    });

    // Center burst
    confetti({
      particleCount: Math.floor(particleCount * 0.5),
      spread: 100,
      origin: { x: 0.5, y: 0.5 },
      colors,
    });
  }, 250);
}

/**
 * Triggers subtle star shower for unlocking achievements
 */
export function fireSparkleBurst(x: number = 0.5, y: number = 0.5) {
  confetti({
    particleCount: 25,
    spread: 60,
    startVelocity: 25,
    origin: { x, y },
    colors: ['#ffd700', '#fff', '#ff2a8d', '#e0aaff'],
    ticks: 80,
  });
}
