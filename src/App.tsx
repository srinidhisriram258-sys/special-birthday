import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { PhotoBackground } from './components/PhotoBackground';
import { MusicPlayer } from './components/MusicPlayer';
import type { MusicPlayerHandle } from './components/MusicPlayer';
import { HeaderNav } from './components/HeaderNav';
import { BunnyFootprints } from './components/BunnyFootprints';
import { TeddyBear3D } from './components/TeddyBear3D';
import { Immersive3DUniverse } from './components/Immersive3DUniverse';
import { FollowButterfly3D } from './components/FollowButterfly3D';
import { CracklingSparkles } from './components/CracklingSparkles';
import { LockScreen } from './components/LockScreen';
import { GoldenCountdownIntro } from './components/GoldenCountdownIntro';
import { AmbientGoldenFireworks } from './components/AmbientGoldenFireworks';
import { EntrancePortal3D } from './components/EntrancePortal3D';
import { Screen1Intro } from './components/Screen1Intro';
import { Screen2Countdown } from './components/Screen2Countdown';
import { Screen3Welcome } from './components/Screen3Welcome';
import { Screen4MemoryGarden } from './components/Screen4MemoryGarden';
import { Screen5SurpriseQuiz } from './components/Screen5SurpriseQuiz';
import { Screen7GiftBox } from './components/Screen7GiftBox';
import { Screen8LetterCelebration } from './components/Screen8LetterCelebration';

const Screen6PhotoGallery = lazy(() =>
  import('./components/Screen6PhotoGallery').then((m) => ({ default: m.Screen6PhotoGallery }))
);

export function App() {
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [showCountdownIntro, setShowCountdownIntro] = useState<boolean>(false);
  const [showEntrancePortal, setShowEntrancePortal] = useState<boolean>(false);
  const [currentScreen, setCurrentScreen] = useState<number>(0);
  const [musicStarted, setMusicStarted] = useState<boolean>(false);
  const musicPlayerRef = useRef<MusicPlayerHandle | null>(null);
  const totalScreens = 8;

  // Auto scroll to top when changing screens or unlocking
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentScreen, isUnlocked]);

  const handlePinSuccess = () => {
    setMusicStarted(true);
    musicPlayerRef.current?.startFromSpecialMoment();
  };

  const handleUnlock = () => {
    setIsUnlocked(true);
    setShowCountdownIntro(true);
    setShowEntrancePortal(true);
    setCurrentScreen(0);
  };

  const handleEnterSurprise = () => {
    setMusicStarted(true);
    setCurrentScreen(1);
  };

  const handleNextScreen = () => {
    if (!musicStarted) {
      setMusicStarted(true);
    }
    setCurrentScreen((prev) => Math.min(prev + 1, totalScreens - 1));
  };

  const handleReplay = () => {
    setCurrentScreen(0);
  };

  const pageVariants = {
    initial: { opacity: 0, scale: 0.96, y: 15 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 1.02, y: -15 },
  };

  const screenTransitions = [
    { initial: { opacity: 0, scale: 0.94 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 1.03 }, glow: 'rgba(212, 175, 112, 0.16)' },
    { initial: { opacity: 0, y: 26 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 }, glow: 'rgba(200, 205, 213, 0.14)' },
    { initial: { opacity: 0, x: 24 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -24 }, glow: 'rgba(232, 162, 184, 0.14)' },
    { initial: { opacity: 0, y: -18, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: 18 }, glow: 'rgba(212, 175, 112, 0.15)' },
    { initial: { opacity: 0, scale: 0.92 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.95 }, glow: 'rgba(232, 201, 139, 0.16)' },
    { initial: { opacity: 0, y: 20, scale: 0.97 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: -16 }, glow: 'rgba(212, 175, 112, 0.14)' },
    { initial: { opacity: 0, scale: 0.94, y: 16 }, animate: { opacity: 1, scale: 1, y: 0 }, exit: { opacity: 0, scale: 1.02 }, glow: 'rgba(232, 201, 139, 0.18)' },
    { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 1.02 }, glow: 'rgba(200, 205, 213, 0.16)' },
  ];
  const activeTransition = screenTransitions[currentScreen] ?? screenTransitions[0];

  return (
    <div className="relative min-h-screen w-full bg-[#070707] text-[#F8F6F0] overflow-x-hidden selection:bg-[#D4AF70] selection:text-[#070707] flex flex-col justify-between">
      {/* 1. Personalized Photo Background (when unlocked) + Cinematic Galaxy Starfield */}
      {isUnlocked && <PhotoBackground />}
      {isUnlocked && !showCountdownIntro && !showEntrancePortal && (
        <motion.div
          key={`aura-${currentScreen}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 pointer-events-none z-[2]"
          style={{
            background: `radial-gradient(circle at 50% 45%, ${activeTransition.glow} 0%, transparent 70%)`,
          }}
        />
      )}
      <StarfieldCanvas transparent={isUnlocked} />
      {isUnlocked && !showCountdownIntro && !showEntrancePortal && (
        <AmbientGoldenFireworks screenKey={currentScreen} />
      )}

      {/* PIN-Unlock 5-Second Golden Countdown Intro -> 3D Entrance Portal -> Screen 1 */}
      <AnimatePresence>
        {isUnlocked && showCountdownIntro && (
          <GoldenCountdownIntro onComplete={() => setShowCountdownIntro(false)} />
        )}
        {isUnlocked && !showCountdownIntro && showEntrancePortal && (
          <EntrancePortal3D onEnterWorld={() => setShowEntrancePortal(false)} />
        )}
      </AnimatePresence>

      {/* 2. Top Navigation Bar (only after unlocking & portal) */}
      {isUnlocked && !showCountdownIntro && !showEntrancePortal && (
        <HeaderNav
          currentScreen={currentScreen}
          totalScreens={totalScreens}
          onNavigate={(screenIdx) => {
            if (!musicStarted && screenIdx > 0) {
              setMusicStarted(true);
            }
            setCurrentScreen(screenIdx);
          }}
        />
      )}

      {/* 3. Floating Dedicated Music Player */}
      <MusicPlayer ref={musicPlayerRef} started={musicStarted} />

      {/* Global Crackling Sparkles & Immersive Multi-Layer 3D Floating Universe */}
      <CracklingSparkles />
      {!showCountdownIntro && !showEntrancePortal && <Immersive3DUniverse />}
      {isUnlocked && !showCountdownIntro && !showEntrancePortal && <FollowButterfly3D />}
      {isUnlocked && !showCountdownIntro && !showEntrancePortal && (
        <BunnyFootprints triggerKey={currentScreen} />
      )}

      {/* Medium-Size 3D Teddy Bear Companion */}
      {isUnlocked && !showCountdownIntro && !showEntrancePortal && <TeddyBear3D />}

      {/* 4. Lock Screen Gate OR Active 8-Screen Experience */}
      <main
        className={`relative z-10 w-full flex-1 flex justify-center ${
          isUnlocked ? 'items-end pt-40 sm:pt-48 pb-8' : 'items-center py-4'
        } px-3 sm:px-6`}
      >
        <AnimatePresence mode="wait">
          {!isUnlocked ? (
            <motion.div
              key="lock-screen"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center"
            >
              <LockScreen onUnlock={handleUnlock} onPinSuccess={handlePinSuccess} />
            </motion.div>
          ) : (
            <>
              {!showCountdownIntro && !showEntrancePortal && currentScreen === 0 && (
            <motion.div
              key="screen-0"
              initial={activeTransition.initial}
              animate={activeTransition.animate}
              exit={activeTransition.exit}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center"
            >
              <Screen1Intro onEnter={handleEnterSurprise} />
            </motion.div>
          )}

          {currentScreen === 1 && (
            <motion.div
              key="screen-1"
              initial={activeTransition.initial}
              animate={activeTransition.animate}
              exit={activeTransition.exit}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center"
            >
              <Screen2Countdown onContinue={handleNextScreen} />
            </motion.div>
          )}

          {currentScreen === 2 && (
            <motion.div
              key="screen-2"
              initial={activeTransition.initial}
              animate={activeTransition.animate}
              exit={activeTransition.exit}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center"
            >
              <Screen3Welcome onContinue={handleNextScreen} />
            </motion.div>
          )}

          {currentScreen === 3 && (
            <motion.div
              key="screen-3"
              initial={activeTransition.initial}
              animate={activeTransition.animate}
              exit={activeTransition.exit}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center"
            >
              <Screen4MemoryGarden onContinue={handleNextScreen} />
            </motion.div>
          )}

          {currentScreen === 4 && (
            <motion.div
              key="screen-4"
              initial={activeTransition.initial}
              animate={activeTransition.animate}
              exit={activeTransition.exit}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center"
            >
              <Screen5SurpriseQuiz onContinue={handleNextScreen} />
            </motion.div>
          )}

          {currentScreen === 5 && (
            <motion.div
              key="screen-5"
              initial={activeTransition.initial}
              animate={activeTransition.animate}
              exit={activeTransition.exit}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center"
            >
              <Suspense
                fallback={
                  <div className="min-h-[60vh] flex items-center justify-center text-sm text-[#D8B18C] tracking-widest uppercase">
                    Namma Little Universe-ku Poitu Irukkom...
                  </div>
                }
              >
                <Screen6PhotoGallery onContinue={handleNextScreen} />
              </Suspense>
            </motion.div>
          )}

          {currentScreen === 6 && (
            <motion.div
              key="screen-6"
              initial={activeTransition.initial}
              animate={activeTransition.animate}
              exit={activeTransition.exit}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center"
            >
              <Screen7GiftBox onContinue={handleNextScreen} />
            </motion.div>
          )}

          {currentScreen === 7 && (
            <motion.div
              key="screen-7"
              initial={activeTransition.initial}
              animate={activeTransition.animate}
              exit={activeTransition.exit}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center"
            >
              <Screen8LetterCelebration onReplay={handleReplay} />
            </motion.div>
          )}
            </>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
