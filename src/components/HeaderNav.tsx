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
      <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#070707]/75 backdrop-blur-xl border border-[#D4AF70]/45 shadow-[0_0_18px_rgba(212,175,112,0.22)]">
        <Heart className="w-3.5 h-3.5 text-[#E8C98B] fill-[#D4AF70] animate-pulse" />
        <span className="font-royal text-xs tracking-[0.2em] font-semibold text-[#F8F6F0]">
          FOREVER
        </span>
        <span className="text-[10px] text-[#D4AF70] font-serif-title">✦</span>
      </div>

      {/* Interactive Step Dots (hidden on tiny screens, visible on tablets/desktops) */}
      <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#070707]/65 backdrop-blur-xl border border-[#C8CDD5]/25">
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
                    ? 'w-5 h-2 bg-gradient-to-r from-[#E8C98B] via-[#D4AF70] to-[#C8CDD5] shadow-[0_0_10px_rgba(212,175,112,0.85)]'
                    : isPassed
                    ? 'w-2 h-2 bg-[#D4AF70]/75'
                    : 'w-2 h-2 bg-[#C8CDD5]/30 hover:bg-[#E8C98B]/60'
                }`}
              />
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity text-[10px] bg-[#070707]/90 text-[#E8C98B] px-2 py-0.5 rounded border border-[#D4AF70]/40 pointer-events-none">
                {screenNames[idx]}
              </span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
