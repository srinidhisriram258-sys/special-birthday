import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Heart, X } from 'lucide-react';

export const SecretLoveEnvelope3D: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);

  const handleClose = () => {
    setModalOpen(false);
    setEnvelopeOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setModalOpen(true)}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full btn-platinum-silver text-xs font-semibold tracking-wider cursor-pointer touch-manipulation"
      >
        <Mail className="w-3.5 h-3.5 text-[#E8C98B]" />
        <span>Secret Envelope ❤️</span>
      </button>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {modalOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={handleClose}
                className="fixed inset-0 z-[200] bg-[#070707]/90 backdrop-blur-xl flex items-center justify-center p-4"
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-md w-full p-6 rounded-3xl glass-panel-glow border border-[#D4AF70]/55 text-center"
                >
                  <button
                    type="button"
                    onClick={handleClose}
                    className="absolute top-4 right-4 p-1.5 rounded-full bg-[#101014] border border-[#C8CDD5]/35 text-[#F8F6F0] cursor-pointer"
                    aria-label="Close secret envelope"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <p className="font-handwriting text-xl sm:text-2xl text-[#E8C98B] mb-5">
                    Unakkaga oru secret message irukku di, Hassini ❤️
                  </p>

                  {/* 3D Royal Black & Champagne-Gold Envelope */}
                  <div
                    onClick={() => setEnvelopeOpen(true)}
                    className="relative mx-auto w-60 h-40 cursor-pointer mb-5"
                    style={{ perspective: 900 }}
                  >
                    {/* Rising Inner Letter */}
                    <motion.div
                      animate={{ y: envelopeOpen ? -34 : 8, opacity: envelopeOpen ? 1 : 0 }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-x-3 top-2 bottom-3 rounded-xl bg-[#070707] border border-[#E8C98B]/70 p-3 flex items-center justify-center shadow-[0_0_25px_rgba(212,175,112,0.35)] z-10 pointer-events-none"
                    >
                      <p className="font-handwriting text-sm sm:text-base text-[#F8F6F0] leading-snug">
                        Unna evlo love panren-nu words-la solla mudiyadhu di. En life-la nee irukkuradhu enakku romba special. Eppovume happy-ah iru, Hassini. ❤️
                      </p>
                    </motion.div>

                    {/* Envelope Body */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#101014] to-[#070707] border-2 border-[#D4AF70]/70 shadow-[0_14px_35px_rgba(0,0,0,0.8)] overflow-hidden">
                      {/* Top Flap */}
                      <motion.div
                        animate={{ rotateX: envelopeOpen ? 165 : 0 }}
                        transition={{ duration: 0.6 }}
                        style={{ transformOrigin: 'top center' }}
                        className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-[#1D1A14] to-[#101014] border-b border-[#D4AF70]/60"
                      />

                      {/* Glowing Heart Wax Seal */}
                      {!envelopeOpen && (
                        <div className="absolute top-14 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-br from-[#E8C98B] to-[#9E763B] border border-[#F8F6F0]/60 shadow-[0_0_18px_rgba(212,175,112,0.8)] flex items-center justify-center z-20">
                          <Heart className="w-5 h-5 text-[#070707] fill-[#070707]" />
                        </div>
                      )}
                    </div>
                  </div>

                  {!envelopeOpen ? (
                    <button
                      type="button"
                      onClick={() => setEnvelopeOpen(true)}
                      className="px-6 py-2.5 rounded-full btn-neon-pink text-xs font-bold tracking-wider uppercase cursor-pointer"
                    >
                      Open Envelope 💌
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleClose}
                      className="px-5 py-2 rounded-full btn-platinum-silver text-xs font-semibold uppercase tracking-wider cursor-pointer"
                    >
                      Close
                    </button>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};
