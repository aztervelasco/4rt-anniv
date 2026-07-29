import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen.jsx';
import GreetingScreen from './components/GreetingScreen.jsx';
import MessageScreen from './components/MessageScreen.jsx';
import Dashboard from './components/Dashboard.jsx';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('loading');
  const shouldReduceMotion = useReducedMotion();
  const audioRef = useRef(null);

  // Initialize single Audio instance on mount with proper cleanup
  useEffect(() => {
    const audio = new Audio('/audio/our-song.mp3');
    audio.loop = true;
    audio.volume = 0.45;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, []);

  // Screen transition animation variants
  const pageVariants = {
    initial: {
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.98,
      y: shouldReduceMotion ? 0 : 10
    },
    animate: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.2 : 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    },
    exit: {
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.98,
      y: shouldReduceMotion ? 0 : -10,
      transition: {
        duration: shouldReduceMotion ? 0.2 : 0.6,
        ease: [0.7, 0, 0.84, 0]
      }
    }
  };

  // Helper to attempt playing audio on user interaction or screen transition
  const tryPlayAudio = () => {
    if (audioRef.current && audioRef.current.paused) {
      audioRef.current.play().catch((err) => {
        console.log('Autoplay policy prevented audio play:', err);
      });
    }
  };

  // Screen 1 (Loading) -> Screen 2 (Greeting)
  const handleLoadingComplete = () => {
    setCurrentScreen('greeting');
    // Attempt playback right as we transition away from loading screen
    tryPlayAudio();
  };

  // Screen 2 (Greeting) -> Screen 3 (Message)
  const handleGreetingNext = () => {
    setCurrentScreen('message');
    // Qualifies user gesture to play audio if browser previously blocked it
    tryPlayAudio();
  };

  // Screen 3 (Message) -> Screen 4 (Dashboard)
  const handleMessageNext = () => {
    setCurrentScreen('dashboard');
    tryPlayAudio();
  };

  return (
    <div className="relative min-h-screen bg-[#121212] overflow-x-hidden">
      <AnimatePresence mode="wait">
        {currentScreen === 'loading' && (
          <motion.div
            key="screen-loading"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full min-h-screen"
          >
            <LoadingScreen onComplete={handleLoadingComplete} />
          </motion.div>
        )}

        {currentScreen === 'greeting' && (
          <motion.div
            key="screen-greeting"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full min-h-screen"
          >
            <GreetingScreen onNext={handleGreetingNext} />
          </motion.div>
        )}

        {currentScreen === 'message' && (
          <motion.div
            key="screen-message"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full min-h-screen"
          >
            <MessageScreen onNext={handleMessageNext} />
          </motion.div>
        )}

        {currentScreen === 'dashboard' && (
          <motion.div
            key="screen-dashboard"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full min-h-screen"
          >
            <Dashboard audioRef={audioRef} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
