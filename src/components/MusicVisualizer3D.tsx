import React, { useEffect, useRef, useState } from 'react';
import { Heart } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

interface MusicVisualizer3DProps {
  audioElement: HTMLAudioElement | null;
  isPlaying: boolean;
}

const BAR_COUNT = 16;

export const MusicVisualizer3D: React.FC<MusicVisualizer3DProps> = ({
  audioElement,
  isPlaying,
}) => {
  const reducedMotion = useReducedMotion();
  const [bars, setBars] = useState<number[]>(() => Array(BAR_COUNT).fill(0.28));
  const analyserRef = useRef<AnalyserNode | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const sourceConnectedRef = useRef<boolean>(false);

  useEffect(() => {
    if (!isPlaying || reducedMotion) {
      setBars(Array(BAR_COUNT).fill(0.2));
      return;
    }

    let rafId = 0;
    let phase = 0;

    // Attempt Web Audio API connection once on the existing HTMLAudioElement
    if (audioElement && !sourceConnectedRef.current) {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          const source = ctx.createMediaElementSource(audioElement);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 64;
          source.connect(analyser);
          analyser.connect(ctx.destination);
          ctxRef.current = ctx;
          analyserRef.current = analyser;
          sourceConnectedRef.current = true;
        }
      } catch {
        // Fallback to smooth CSS/JS waveform if browser restricts MediaElementSource
        sourceConnectedRef.current = true;
      }
    }

    if (ctxRef.current && ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {});
    }

    const dataArray = analyserRef.current
      ? new Uint8Array(analyserRef.current.frequencyBinCount)
      : null;

    let lastTick = 0;
    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (now - lastTick < 55) return; // ~18fps smooth update without excessive React re-renders
      lastTick = now;
      phase += 0.25;

      if (analyserRef.current && dataArray) {
        analyserRef.current.getByteFrequencyData(dataArray);
        const hasSignal = dataArray.some((v) => v > 4);
        if (hasSignal) {
          const next = Array.from({ length: BAR_COUNT }, (_, i) => {
            const raw = dataArray[i % dataArray.length] / 255;
            return Math.max(0.18, Math.min(1, raw * 1.15));
          });
          setBars(next);
          return;
        }
      }

      // Graceful animated wave fallback
      const fallback = Array.from({ length: BAR_COUNT }, (_, i) => {
        const wave = Math.sin(phase + i * 0.55) * 0.35 + Math.cos(phase * 0.7 - i * 0.3) * 0.2;
        return Math.max(0.2, Math.min(0.95, 0.45 + wave));
      });
      setBars(fallback);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [audioElement, isPlaying, reducedMotion]);

  return (
    <div
      className="my-2.5 p-2.5 rounded-2xl bg-[#070707]/75 border border-[#D4AF70]/35 flex items-center gap-3 shadow-[inset_0_1px_1px_rgba(200,205,213,0.2)]"
      aria-label="Music visualizer"
    >
      {/* Circular Audio Waveform Surrounding a Heart */}
      <div className="relative w-10 h-10 shrink-0 flex items-center justify-center">
        <span
          className={`absolute inset-0 rounded-full border border-[#D4AF70]/70 transition-transform duration-300 ${
            isPlaying && !reducedMotion ? 'animate-ping opacity-40' : 'opacity-30'
          }`}
        />
        <span className="absolute inset-1 rounded-full border border-[#C8CDD5]/50" />
        <Heart
          className={`w-4 h-4 text-[#E8C98B] fill-[#D4AF70] ${
            isPlaying && !reducedMotion ? 'animate-pulse' : ''
          }`}
        />
      </div>

      {/* Floating 3D Gold & Platinum-Silver Frequency Bars */}
      <div className="flex-1 flex items-end justify-between gap-[3px] h-8 px-1">
        {bars.map((val, idx) => (
          <span
            key={idx}
            className="w-1.5 rounded-full transition-all duration-100"
            style={{
              height: `${Math.round(val * 100)}%`,
              background:
                idx % 2 === 0
                  ? 'linear-gradient(180deg, #F3DCAA, #D4AF70)'
                  : 'linear-gradient(180deg, #F8F6F0, #C8CDD5)',
              boxShadow:
                idx % 2 === 0
                  ? '0 0 6px rgba(212,175,112,0.5)'
                  : '0 0 5px rgba(200,205,213,0.4)',
            }}
          />
        ))}
      </div>
    </div>
  );
};
