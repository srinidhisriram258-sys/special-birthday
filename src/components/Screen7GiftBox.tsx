import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';
import { fireHeartConfetti, fireSparkleBurst } from '../utils/confetti';
import { WhiteRabbit3D } from './WhiteRabbit3D';
import { TimeCapsule3D } from './TimeCapsule3D';
import { SecretLoveEnvelope3D } from './SecretLoveEnvelope3D';
import { MusicalLoveBox3D } from './MusicalLoveBox3D';
import { MagicMirror3D } from './MagicMirror3D';
import { ThreeSecretGifts3D } from './ThreeSecretGifts3D';

interface Screen7GiftBoxProps {
  onContinue: () => void;
}

export const Screen7GiftBox: React.FC<Screen7GiftBoxProps> = ({ onContinue }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [bunnyTapped, setBunnyTapped] = useState<boolean>(false);

  const handleOpenGift = () => {
    if (isOpen) return;
    setIsOpen(true);
    fireHeartConfetti();
    setTimeout(() => fireSparkleBurst(0.5, 0.5), 300);
  };

  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 py-12 text-center overflow-hidden">
      {/* Background Glow */}
      <div className="absolute w-[360px] sm:w-[500px] h-[360px] sm:h-[500px] rounded-full bg-pink-600/15 blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.92 }}
        className="relative z-10 max-w-lg w-full flex flex-col items-center"
      >
        {/* Header Badge */}
        <div className="mb-2 inline-flex items-center gap-2 px-4 py-1 rounded-full bg-pink-500/15 border border-pink-500/30 text-xs font-semibold tracking-[0.2em] text-pink-300">
          <Sparkles className="w-3.5 h-3.5 text-pink-400" />
          <span>UNAKKAGA GIFT TIME</span>
        </div>

        <h2 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
          {birthdayConfig.giftBox.title}
        </h2>

        <p className="text-xs sm:text-sm text-pink-100/70 font-light mb-4 max-w-sm">
          {birthdayConfig.giftBox.subtitle}
        </p>

        {/* Small 3D White Rabbit holding a Rose-Gold Gift Box */}
        <div className="mb-3 flex flex-col items-center">
          <WhiteRabbit3D
            size={112}
            holdingGift={true}
            onBunnyTap={() => {
              setBunnyTapped(true);
              fireSparkleBurst(0.5, 0.35);
            }}
          />
          {bunnyTapped ? (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs sm:text-sm font-handwriting text-rose-200 bg-pink-500/15 border border-pink-400/35 px-4 py-1.5 rounded-full shadow-sm"
            >
              En manasula irundhu oru chinna gift-ah unakkaga thookittu vandha bunny ❤️
            </motion.p>
          ) : (
            <span className="text-[11px] text-pink-200/60">Bunny-ah tap panni oru sweet note paaru di 🐰</span>
          )}
        </div>

        {/* 3D Interactive Gift Box or Revealed Card */}
        <div className="relative w-full flex items-center justify-center select-none min-h-[260px]">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="wrapped-box"
                onClick={handleOpenGift}
                whileHover={{ scale: 1.08, rotate: [0, -3, 3, 0] }}
                whileTap={{ scale: 0.95 }}
                exit={{ scale: 0.6, opacity: 0 }}
                className="cursor-pointer group relative flex flex-col items-center justify-center py-4"
              >
                {/* Floating Prompt above box */}
                <motion.div
                  animate={{ y: [-4, 4, -4] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="mb-4 whitespace-nowrap px-3.5 py-1.5 rounded-full bg-pink-500/20 border border-pink-400/40 text-[11px] font-semibold text-pink-200 shadow-[0_0_15px_rgba(255,42,141,0.4)]"
                >
                  {birthdayConfig.giftBox.clickToOpenPrompt}
                </motion.div>

                {/* 3D Gift Box Visual */}
                <div className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-3xl bg-gradient-to-tr from-pink-800 via-rose-700 to-pink-600 border border-pink-300/40 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_50px_rgba(255,42,141,0.5)] flex items-center justify-center overflow-hidden">
                  {/* Golden Ribbons */}
                  <div className="absolute inset-y-0 w-8 bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500 shadow-md" />
                  <div className="absolute inset-x-0 h-8 bg-gradient-to-b from-amber-400 via-yellow-200 to-amber-500 shadow-md" />

                  {/* Big Golden Bow on top */}
                  <div className="absolute top-3 z-10 flex items-center justify-center">
                    <div className="w-12 h-8 rounded-full border-2 border-yellow-200 bg-amber-400/80 -rotate-12 shadow-md" />
                    <div className="w-12 h-8 rounded-full border-2 border-yellow-200 bg-amber-400/80 rotate-12 -ml-4 shadow-md" />
                  </div>

                  <Sparkles className="w-8 h-8 text-yellow-200 animate-spin z-20" style={{ animationDuration: '8s' }} />
                </div>
              </motion.div>
            ) : (
              /* Unwrapped Gift State in clean layout flow */
              <motion.div
                key="unwrapped-box"
                initial={{ scale: 0.8, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                className="p-6 sm:p-8 rounded-3xl glass-panel-glow border border-pink-500/40 shadow-[0_0_80px_rgba(255,42,141,0.4)] flex flex-col items-center max-w-md w-full"
              >
                <div className="w-24 h-24 rounded-2xl overflow-hidden border border-pink-400/40 mb-3 shadow-[0_0_20px_rgba(255,42,141,0.3)] bg-pink-950/40 flex items-center justify-center">
                  <img
                    src={birthdayConfig.giftBox.stickerUrl}
                    alt="Surprise jar sticker"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <span className="text-4xl hidden">🎁💖</span>
                </div>

                <h3 className="font-cursive text-3xl sm:text-4xl text-neon-pink mb-2 font-normal">
                  {birthdayConfig.giftBox.modalTitle}
                </h3>

                <p className="text-xs sm:text-sm text-pink-100/90 font-light max-w-xs leading-relaxed mb-4">
                  {birthdayConfig.giftBox.modalMessage}
                </p>

                <p className="text-[11px] font-handwriting text-[#E8C98B] mb-3 tracking-wide">
                  Next: En manasula irukkura unmaiyaana kadhal kadhai... 💌✨
                </p>

                <motion.button
                  onClick={onContinue}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full btn-neon-pink font-semibold text-xs tracking-[0.15em] text-white shadow-xl"
                >
                  <span>{birthdayConfig.giftBox.continueButtonText}</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Golden Time Capsule, Secret Envelope, Music Box, Magic Mirror & 3 Secret Gifts */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <TimeCapsule3D />
          <SecretLoveEnvelope3D />
          <MusicalLoveBox3D />
          <MagicMirror3D />
          <ThreeSecretGifts3D />
        </div>
      </motion.div>
    </div>
  );
};
