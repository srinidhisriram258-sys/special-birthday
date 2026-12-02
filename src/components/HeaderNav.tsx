import React from 'react';
import { Heart } from 'lucide-react';

interface HeaderNavProps {
  currentScreen: number;
  totalScreens: number;
  onNavigate?: (screenIndex: number) => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({ currentScreen, totalScreens, onNavigate }) => {
  const screenNames = [
    'Intro',
    'Countdown',
    'Welcome',
    'Garden',
    'Surprise',
    'Memories',
    'Gift',
    'Letter',
  ];

  return (
    <header className="fixed top-4 left-4 z-40 flex items-center gap-3">
      {/* Brand logo pill */}
      <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-xl border border-pink-500/25 shadow-[0_0_15px_rgba(255,42,141,0.2)]">
        <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500 animate-pulse" />
        <span className="font-royal text-xs tracking-[0.2em] font-semibold text-white/90">
          FOREVER
        </span>
        <span className="text-[10px] text-pink-400 font-serif-title">✦</span>
      </div>

      {/* Interactive Step Dots (hidden on tiny screens, visible on tablets/desktops) */}
      <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/30 backdrop-blur-xl border border-white/10">
        {Array.from({ length: totalScreens }).map((_, idx) => {
          const isActive = idx === currentScreen;
          const isPassed = idx < currentScreen;

          return (
            <button
              key={idx}
              onClick={() => onNavigate && onNavigate(idx)}
              className="group relative flex items-center justify-center p-1"
              title={`Jump to ${screenNames[idx] || `Step ${idx + 1}`}`}
            >
              <span
                className={`transition-all duration-300 rounded-full ${
                  isActive
                    ? 'w-5 h-2 bg-gradient-to-r from-pink-500 to-purple-500 shadow-[0_0_10px_rgba(255,42,141,0.8)]'
                    : isPassed
                    ? 'w-2 h-2 bg-pink-400/60'
                    : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                }`}
              />
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity text-[10px] bg-black/80 text-pink-200 px-2 py-0.5 rounded border border-pink-500/30 pointer-events-none">
                {screenNames[idx]}
              </span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
