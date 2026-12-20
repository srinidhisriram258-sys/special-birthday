import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface LuxuryButterfliesProps {
  zIndexClass?: string;
}

interface ButterflySpec {
  id: string;
  primary: string;
  secondary: string;
  glow: string;
  size: number;
  positionClass: string;
  xPath: number[];
  yPath: number[];
  rotatePath: number[];
  duration: number;
  delay: number;
}

const BUTTERFLIES: ButterflySpec[] = [
  {
    id: 'gold-top-left',
    primary: '#E8C98B',
    secondary: '#D4AF70',
    glow: 'rgba(212, 175, 112, 0.72)',
    size: 30,
    positionClass: 'top-[14%] left-[4%] sm:left-[7%]',
    xPath: [0, 14, 22, 8, 0],
    yPath: [0, -14, -4, 10, 0],
    rotatePath: [-8, 6, 12, -4, -8],
    duration: 11,
    delay: 0,
  },
  {
    id: 'silver-top-right',
    primary: '#F8F6F0',
    secondary: '#C8CDD5',
    glow: 'rgba(200, 205, 213, 0.68)',
    size: 26,
    positionClass: 'top-[18%] right-[4%] sm:right-[7%]',
    xPath: [0, -16, -8, -20, 0],
    yPath: [0, 10, -12, 4, 0],
    rotatePath: [10, -6, 8, -10, 10],
    duration: 12.5,
    delay: 0.8,
  },
  {
    id: 'rosegold-mid-left',
    primary: '#E8A2B8',
    secondary: '#D4AF70',
    glow: 'rgba(232, 162, 184, 0.65)',
    size: 20,
    positionClass: 'hidden sm:block top-[52%] left-[3%]',
    xPath: [0, 16, 10, 0],
    yPath: [0, -18, 8, 0],
    rotatePath: [-6, 10, -4, -6],
    duration: 13.5,
    delay: 1.4,
  },
  {
    id: 'gold-mid-right',
    primary: '#D4AF70',
    secondary: '#F3DCAA',
    glow: 'rgba(232, 201, 139, 0.72)',
    size: 24,
    positionClass: 'hidden sm:block top-[48%] right-[3.5%]',
    xPath: [0, -14, -22, -6, 0],
    yPath: [0, -16, 6, 12, 0],
    rotatePath: [8, -10, 4, 12, 8],
    duration: 14,
    delay: 0.4,
  },
  {
    id: 'silver-bottom-left',
    primary: '#C8CDD5',
    secondary: '#E8C98B',
    glow: 'rgba(200, 205, 213, 0.6)',
    size: 22,
    positionClass: 'bottom-[13%] left-[5%] sm:left-[8%]',
    xPath: [0, 12, 4, 16, 0],
    yPath: [0, -10, -2, -14, 0],
    rotatePath: [-10, 4, -2, 8, -10],
    duration: 10.5,
    delay: 1.9,
  },
];

export const LuxuryButterflies: React.FC<LuxuryButterfliesProps> = ({
  zIndexClass = 'z-[12]',
}) => {
  const reducedMotion = useReducedMotion();
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  if (reducedMotion || !tabVisible) return null;

  return (
    <div
      className={`fixed inset-0 pointer-events-none overflow-hidden ${zIndexClass}`}
      aria-hidden="true"
    >
      {BUTTERFLIES.map((b) => (
        <motion.div
          key={b.id}
          className={`absolute ${b.positionClass}`}
          animate={{
            x: b.xPath,
            y: b.yPath,
            rotate: b.rotatePath,
            scale: [1, 1.06, 0.96, 1.04, 1],
          }}
          transition={{
            duration: b.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: b.delay,
          }}
          style={{
            filter: `drop-shadow(0 0 8px ${b.glow})`,
          }}
        >
          <svg
            width={b.size}
            height={b.size}
            viewBox="0 0 40 40"
            className="overflow-visible"
          >
            {/* Left Wings */}
            <g className="butterfly-wing-left">
              <path
                d="M20 20 C13 8, 2 8, 4 19 C5 24, 12 24, 20 21 Z"
                fill={b.primary}
                fillOpacity="0.88"
                stroke="#F8F6F0"
                strokeWidth="0.6"
              />
              <path
                d="M20 21 C14 23, 7 29, 10 33 C14 36, 18 30, 20 22 Z"
                fill={b.secondary}
                fillOpacity="0.85"
                stroke="#F8F6F0"
                strokeWidth="0.5"
              />
            </g>

            {/* Right Wings */}
            <g className="butterfly-wing-right">
              <path
                d="M20 20 C27 8, 38 8, 36 19 C35 24, 28 24, 20 21 Z"
                fill={b.primary}
                fillOpacity="0.88"
                stroke="#F8F6F0"
                strokeWidth="0.6"
              />
              <path
                d="M20 21 C26 23, 33 29, 30 33 C26 36, 22 30, 20 22 Z"
                fill={b.secondary}
                fillOpacity="0.85"
                stroke="#F8F6F0"
                strokeWidth="0.5"
              />
            </g>

            {/* Metallic Body & Antennae */}
            <ellipse cx="20" cy="21" rx="1.1" ry="6.2" fill="#F8F6F0" />
            <path
              d="M19.5 15 C18 11, 16 10, 15 10.5 M20.5 15 C22 11, 24 10, 25 10.5"
              stroke="#E8C98B"
              strokeWidth="0.8"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};
