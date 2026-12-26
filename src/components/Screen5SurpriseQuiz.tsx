import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, HelpCircle, Crown, RotateCcw, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';
import type { QuizQuestion } from '../config/birthday';
import { fireHeartConfetti, fireSparkleBurst, fireGrandCelebration } from '../utils/confetti';
import { FireworksCanvas } from './FireworksCanvas';

interface Screen5SurpriseQuizProps {
  onContinue: () => void;
}

export const Screen5SurpriseQuiz: React.FC<Screen5SurpriseQuizProps> = ({ onContinue }) => {
  // Mode: 'question' (Yes/No proposal) | 'question_won' (Congratulations) | 'quiz' (8-question quiz) | 'quiz_result' (Final Score)
  const [mode, setMode] = useState<'question' | 'question_won' | 'quiz' | 'quiz_result'>('question');

  // Evasive "No" button state
  const [noOffset, setNoOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [evasiveIdx, setEvasiveIdx] = useState<number>(0);

  // Quiz state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedbackModal, setShowFeedbackModal] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  const evasivePhrases = birthdayConfig.interactiveSurprise.evasiveResponses;
  const totalQuestions = birthdayConfig.quiz.questions.length;

  const dodgeNoButton = () => {
    const angle = Math.random() * Math.PI * 2;
    const distance = 80 + Math.random() * 60;
    const nextX = Math.cos(angle) * distance;
    const nextY = Math.sin(angle) * distance;

    setNoOffset({ x: nextX, y: nextY });
    setEvasiveIdx((prev) => (prev + 1) % evasivePhrases.length);
  };

  const handleYes = () => {
    fireHeartConfetti();
    setMode('question_won');
  };

  const currentQ: QuizQuestion | undefined = birthdayConfig.quiz.questions[currentQuestionIndex];

  const handleAnswer = (optionIdx: number) => {
    // Prevent double submissions
    if (selectedOption !== null || showFeedbackModal || !currentQ) return;
    setSelectedOption(optionIdx);

    // Supports single or multiple valid answers (e.g., Q4 accepts A or B)
    const correct = currentQ.correctIndices.includes(optionIdx);
    setIsCorrect(correct);
    setShowFeedbackModal(true);

    if (correct) {
      setScore((prev) => prev + 1);
      fireHeartConfetti();
      fireSparkleBurst(0.5, 0.45);
    }
  };

  const handleNextQuizQuestion = () => {
    setShowFeedbackModal(false);
    setSelectedOption(null);

    if (currentQuestionIndex + 1 < totalQuestions) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      // Quiz finished -> Show Final Score screen
      setMode('quiz_result');
      if (score === totalQuestions) {
        fireGrandCelebration();
      } else {
        fireHeartConfetti();
      }
    }
  };

  const handleRetryQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setShowFeedbackModal(false);
    setIsCorrect(false);
    setScore(0);
    setMode('quiz');
  };

  const isPerfectScore = score === totalQuestions;

  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 py-12 text-center overflow-hidden">
      {/* Active Fireworks on Perfect 8/8 Score */}
      {mode === 'quiz_result' && isPerfectScore && !reducedMotion && <FireworksCanvas active={true} />}

      {/* Background Soft Glow */}
      <div className="absolute w-[380px] sm:w-[550px] h-[380px] sm:h-[550px] rounded-full bg-pink-600/15 blur-[100px] pointer-events-none" />

      {/* PHASE 1: Evasive Question ("Will you stay by my side forever?") */}
      {mode === 'question' && (
        <motion.div
          key="question-phase"
          initial={{ opacity: 0, scale: 0.93 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.93 }}
          className="relative z-10 max-w-lg w-full p-6 sm:p-10 rounded-3xl glass-panel-glow border border-pink-500/40 shadow-[0_0_80px_rgba(255,42,141,0.3)] flex flex-col items-center"
        >
          <motion.div
            animate={
              reducedMotion
                ? undefined
                : {
                    scale: [1, 1.2, 1],
                    rotate: [0, 5, -5, 0],
                  }
            }
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="mb-4 text-5xl sm:text-6xl select-none"
          >
            💖
          </motion.div>

          <h2 className="font-cursive text-4xl sm:text-5xl text-neon-pink mb-4 font-normal leading-tight">
            {birthdayConfig.interactiveSurprise.question}
          </h2>

          <p className="text-xs sm:text-sm text-pink-200/60 font-light mb-8">
            There is only one correct answer in the universe... ✨
          </p>

          <div className="relative w-full min-h-[120px] flex items-center justify-center gap-6">
            <motion.button
              onClick={handleYes}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 sm:px-10 py-3.5 sm:py-4 rounded-full btn-neon-pink font-semibold text-sm sm:text-base tracking-[0.15em] text-white shadow-[0_0_30px_rgba(255,42,141,0.8)] z-10"
            >
              {birthdayConfig.interactiveSurprise.yesButtonText}
            </motion.button>

            <motion.button
              onMouseEnter={dodgeNoButton}
              onTouchStart={dodgeNoButton}
              onClick={dodgeNoButton}
              animate={{
                x: noOffset.x,
                y: noOffset.y,
              }}
              transition={{ type: 'spring', stiffness: 350, damping: 20 }}
              className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white/70 border border-white/20 text-xs sm:text-sm font-medium transition-colors select-none cursor-pointer"
            >
              {noOffset.x === 0 ? birthdayConfig.interactiveSurprise.noButtonText : evasivePhrases[evasiveIdx]}
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* PHASE 1 WON: Congratulations Popup */}
      {mode === 'question_won' && (
        <motion.div
          key="won-phase"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-md w-full p-6 sm:p-9 rounded-3xl glass-panel-glow border border-pink-500/40 shadow-[0_0_80px_rgba(255,42,141,0.35)] flex flex-col items-center"
        >
          <h2 className="font-cursive text-4xl sm:text-5xl text-neon-pink mb-2">
            {birthdayConfig.interactiveSurprise.successTitle}
          </h2>

          <div className="my-4 w-36 h-36 rounded-2xl overflow-hidden border-2 border-pink-500/40 shadow-[0_0_25px_rgba(255,42,141,0.4)] bg-black/40 flex items-center justify-center">
            <img
              src={birthdayConfig.interactiveSurprise.successSticker}
              alt="Cute bear sticker"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <span className="text-5xl hidden">🐻💕</span>
          </div>

          <p className="text-sm sm:text-base text-pink-100/90 font-light mb-6 leading-relaxed max-w-xs">
            {birthdayConfig.interactiveSurprise.successSubtitle}
          </p>

          <motion.button
            onClick={() => setMode('quiz')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full btn-neon-pink font-semibold text-xs sm:text-sm tracking-[0.15em] text-white shadow-xl"
          >
            <span>{birthdayConfig.interactiveSurprise.proceedToQuizButtonText}</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      )}

      {/* PHASE 2: Interactive 8-Question Tanglish Love Quiz */}
      {mode === 'quiz' && currentQ && (
        <motion.div
          key="quiz-phase"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="relative z-10 max-w-lg w-full p-5 sm:p-9 rounded-3xl glass-panel-glow border border-pink-500/35 shadow-[0_0_70px_rgba(255,42,141,0.25)] flex flex-col items-center"
        >
          {/* Progress & Score Header */}
          <div className="w-full flex flex-wrap items-center justify-center gap-2 mb-4">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-pink-500/15 border border-pink-500/30 text-xs text-pink-200">
              <HelpCircle className="w-3.5 h-3.5 text-pink-400" />
              <span>
                Question {currentQuestionIndex + 1} / {totalQuestions}
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-500/20 border border-purple-400/35 text-xs font-semibold text-pink-100">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>
                Score: {score} / {totalQuestions}
              </span>
            </div>
          </div>

          {/* Animated Question & Options */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQ.id}
              initial={{ opacity: 0, x: reducedMotion ? 0 : 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reducedMotion ? 0 : -18 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="w-full flex flex-col items-center"
            >
              <h3 className="font-serif-title text-lg sm:text-2xl font-bold text-white mb-5 leading-snug">
                {currentQ.question}
              </h3>

              <div className="w-full space-y-2.5 sm:space-y-3 mb-2">
                {currentQ.options.map((option, idx) => (
                  <motion.button
                    key={idx}
                    type="button"
                    disabled={selectedOption !== null || showFeedbackModal}
                    whileHover={selectedOption === null ? { scale: 1.015, x: 3 } : undefined}
                    whileTap={selectedOption === null ? { scale: 0.98 } : undefined}
                    onClick={() => handleAnswer(idx)}
                    className="w-full min-h-[48px] p-3.5 sm:p-4 rounded-2xl bg-white/5 hover:bg-white/10 disabled:opacity-60 border border-pink-500/20 hover:border-pink-500/50 text-left text-xs sm:text-sm text-pink-50/90 font-light flex items-center justify-between gap-3 transition-all shadow-sm"
                  >
                    <span className="leading-relaxed">{option}</span>
                    <span className="shrink-0 w-7 h-7 rounded-full border border-pink-400/30 flex items-center justify-center text-[11px] font-semibold text-pink-300">
                      {String.fromCharCode(65 + idx)}
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Quiz Feedback Modal */}
          <AnimatePresence>
            {showFeedbackModal && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={
                  !isCorrect && !reducedMotion
                    ? {
                        opacity: 1,
                        scale: 1,
                        x: [0, -10, 10, -8, 8, -4, 4, 0],
                      }
                    : { opacity: 1, scale: 1 }
                }
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: !isCorrect ? 0.45 : 0.3 }}
                className="absolute inset-0 z-30 rounded-3xl bg-black/92 backdrop-blur-xl border border-pink-500/50 p-6 flex flex-col items-center justify-center"
              >
                <div className="w-28 h-28 rounded-2xl overflow-hidden border-2 border-pink-500/40 mb-3 shadow-[0_0_20px_rgba(255,42,141,0.3)] bg-pink-950/40 flex items-center justify-center">
                  <img
                    src={
                      isCorrect
                        ? currentQ.stickerCorrect || './assets/sticker_happy.jpg'
                        : currentQ.stickerWrong || './assets/sticker_crying.jpg'
                    }
                    alt="Reaction sticker"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <span className="text-4xl hidden">{isCorrect ? '💖' : '🥺'}</span>
                </div>

                <h4
                  className={`text-xl sm:text-2xl font-bold mb-1.5 ${
                    isCorrect ? 'text-neon-pink' : 'text-amber-300'
                  }`}
                >
                  {isCorrect ? birthdayConfig.quiz.correctHeading : birthdayConfig.quiz.wrongHeading}
                </h4>

                <p className="text-xs sm:text-sm text-pink-100/90 font-light mb-5 max-w-xs leading-relaxed">
                  {isCorrect ? currentQ.reactionCorrect : currentQ.reactionWrong}
                </p>

                <motion.button
                  onClick={handleNextQuizQuestion}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-8 py-3 rounded-full btn-neon-pink font-semibold text-xs sm:text-sm tracking-[0.15em] text-white shadow-lg"
                >
                  <span>
                    {currentQuestionIndex + 1 < totalQuestions ? 'Continue 💖' : 'See Final Score ✨'}
                  </span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}

      {/* PHASE 3: Quiz Final Score & Royal Love Message */}
      {mode === 'quiz_result' && (
        <motion.div
          key="result-phase"
          initial={{ opacity: 0, scale: 0.92, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-30 max-w-xl w-full p-6 sm:p-10 rounded-3xl glass-panel-glow border border-[#D4AF70]/55 shadow-[0_0_90px_rgba(212,175,112,0.28)] flex flex-col items-center overflow-hidden"
        >
          {/* Subtle Floating Gold Hearts & Sparkles */}
          {!reducedMotion && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
              <motion.span
                animate={{ y: [0, -14, 0], opacity: [0.45, 0.9, 0.45] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-5 left-6 text-sm text-[#E8C98B]"
              >
                ✦
              </motion.span>
              <motion.span
                animate={{ y: [0, -12, 0], opacity: [0.4, 0.85, 0.4] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
                className="absolute top-6 right-7 text-sm text-[#D4AF70]"
              >
                💛
              </motion.span>
              <motion.span
                animate={{ y: [0, -10, 0], opacity: [0.35, 0.8, 0.35] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
                className="absolute bottom-20 left-8 text-xs text-[#C8CDD5]"
              >
                ✧
              </motion.span>
              <motion.span
                animate={{ y: [0, -12, 0], opacity: [0.4, 0.85, 0.4] }}
                transition={{ duration: 4.0, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="absolute bottom-20 right-8 text-xs text-[#E8A2B8]"
              >
                ❤️
              </motion.span>
            </div>
          )}

          {isPerfectScore ? (
            <motion.div
              animate={reducedMotion ? undefined : { y: [-4, 4, -4], rotate: [-4, 4, -4] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              className="mb-3 inline-flex items-center justify-center p-3.5 rounded-full bg-[#D4AF70]/20 border border-[#E8C98B]/55 shadow-[0_0_30px_rgba(212,175,112,0.45)]"
            >
              <Crown className="w-9 h-9 sm:w-10 sm:h-10 text-[#E8C98B]" />
            </motion.div>
          ) : (
            <div className="mb-3 w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#D4AF70]/50 shadow-[0_0_20px_rgba(212,175,112,0.3)]">
              <img
                src="./assets/sticker_bears.jpg"
                alt="Cute bears sticker"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Score Pill */}
          <div className="mb-3 inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#101014]/85 border border-[#D4AF70]/45 text-xs font-bold tracking-[0.15em] text-[#E8C98B] uppercase">
            <span>
              Final Score: {score} / {totalQuestions}
            </span>
          </div>

          {/* Recipient Name with Royal Highlight on 8/8 */}
          {isPerfectScore && (
            <p className="font-cursive text-3xl sm:text-4xl text-neon-gold mb-1">
              {birthdayConfig.personName} 👑
            </p>
          )}

          <h2 className="font-serif-title text-2xl sm:text-3xl font-bold text-[#F8F6F0] mb-4 leading-snug">
            {isPerfectScore
              ? birthdayConfig.quiz.perfectScoreTitle
              : birthdayConfig.quiz.imperfectScoreTitle}
          </h2>

          {/* Exact Personal Quiz Completion Message with August 4, 2024 & my Hassini Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8 }}
            className="mb-7 px-5 py-4 rounded-2xl bg-[#070707]/70 border border-[#D4AF70]/40 shadow-[inset_0_1px_1px_rgba(200,205,213,0.2)] max-w-md"
          >
            <p className="font-handwriting text-xl sm:text-2xl text-[#F8F6F0] leading-relaxed">
              Hassini, namma journey perfect-ah irundhadhilla… sandaigalum, kastangalum neraya irundhuchu. Aana ella situation-layum enakku venumnu thonunadhu nee mattum dhaan.{' '}
              <span className="text-[#E8C98B] font-bold drop-shadow-[0_0_10px_rgba(212,175,112,0.75)]">
                August 4, 2024
              </span>
              -la start aana indha story, enakku eppovum special. Happy Birthday,{' '}
              <span className="text-[#E8C98B] font-bold drop-shadow-[0_0_10px_rgba(212,175,112,0.75)]">
                my Hassini
              </span>
              ! ❤️
            </p>
          </motion.div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
            <motion.button
              onClick={handleRetryQuiz}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full btn-platinum-silver text-xs sm:text-sm font-semibold tracking-wider cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{birthdayConfig.quiz.retryButtonText}</span>
            </motion.button>

            <motion.button
              onClick={() => {
                fireHeartConfetti();
                onContinue();
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full btn-neon-pink font-semibold text-xs sm:text-sm tracking-[0.15em] shadow-xl cursor-pointer"
            >
              <span>{birthdayConfig.quiz.finishButtonText}</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
