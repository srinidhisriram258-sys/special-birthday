import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { PhotoBackground } from './components/PhotoBackground';
import { MusicPlayer } from './components/MusicPlayer';
import type { MusicPlayerHandle } from './components/MusicPlayer';
import { HeaderNav } from './components/HeaderNav';
import { BunnyFootprints } from './components/BunnyFootprints';
import { TeddyBear3D } from './components/TeddyBear3D';
import { LockScreen } from './components/LockScreen';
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

  return (
    <div className="relative min-h-screen w-full bg-[#090207] text-[#fff5f9] overflow-x-hidden selection:bg-pink-500 selection:text-white flex flex-col justify-between">
      {/* 1. Personalized Photo Background (when unlocked) + Cinematic Galaxy Starfield */}
      {isUnlocked && <PhotoBackground />}
      <StarfieldCanvas transparent={isUnlocked} />

      {/* 2. Top Navigation Bar (only after unlocking) */}
      {isUnlocked && (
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

      {/* Subtle Bunny Footprints on Selected Transitions */}
      {isUnlocked && <BunnyFootprints triggerKey={currentScreen} />}

      {/* Medium-Size 3D Teddy Bear Companion */}
      {isUnlocked && <TeddyBear3D />}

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
              {currentScreen === 0 && (
            <motion.div
              key="screen-0"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center"
            >
              <Screen1Intro onEnter={handleEnterSurprise} />
            </motion.div>
          )}

          {currentScreen === 1 && (
            <motion.div
              key="screen-1"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center"
            >
              <Screen2Countdown onContinue={handleNextScreen} />
            </motion.div>
          )}

          {currentScreen === 2 && (
            <motion.div
              key="screen-2"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center"
            >
              <Screen3Welcome onContinue={handleNextScreen} />
            </motion.div>
          )}

          {currentScreen === 3 && (
            <motion.div
              key="screen-3"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center"
            >
              <Screen4MemoryGarden onContinue={handleNextScreen} />
            </motion.div>
          )}

          {currentScreen === 4 && (
            <motion.div
              key="screen-4"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center"
            >
              <Screen5SurpriseQuiz onContinue={handleNextScreen} />
            </motion.div>
          )}

          {currentScreen === 5 && (
            <motion.div
              key="screen-5"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center"
            >
              <Suspense
                fallback={
                  <div className="min-h-[60vh] flex items-center justify-center text-sm text-[#D8B18C] tracking-widest uppercase">
                    Entering Our Little Universe...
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
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center"
            >
              <Screen7GiftBox onContinue={handleNextScreen} />
            </motion.div>
          )}

          {currentScreen === 7 && (
            <motion.div
              key="screen-7"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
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
