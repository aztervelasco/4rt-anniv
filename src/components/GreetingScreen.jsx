import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';

export default function GreetingScreen({ onNext }) {
  const shouldReduceMotion = useReducedMotion();

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onNext();
    }
  };

  return (
    <motion.div
      key="greeting-screen"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      onClick={onNext}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label="Happy 4th Anniversary My Love. Tap anywhere to continue."
      className="fixed inset-0 z-50 flex flex-col items-center justify-between p-6 bg-[#121212] text-stone-100 cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-rose-500/50"
    >
      {/* Soft background radial ambient aura */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-rose-950/40 via-[#121212] to-[#121212] pointer-events-none" />

      {/* Decorative top badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="pt-8 flex items-center gap-2 text-rose-300/70 text-sm tracking-[0.3em] font-sans-clean uppercase"
      >
        <Sparkles className="w-4 h-4 text-amber-400" />
        <span>Chapter IV • 4 Years Together</span>
        <Sparkles className="w-4 h-4 text-amber-400" />
      </motion.div>

      {/* Main Centered Floating & Glowing Text */}
      <div className="relative flex flex-col items-center justify-center my-auto text-center px-4 max-w-3xl">
        {/* Soft blurred glow duplicate layer behind text */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-40 blur-xl text-rose-500 select-none"
        >
          <span className="font-serif-romantic text-4xl sm:text-5xl md:text-7xl font-bold leading-tight">
            Happy 4th Anniversary,
          </span>
          <span className="font-serif-romantic text-5xl sm:text-6xl md:text-8xl font-bold leading-tight text-amber-300">
            My Love! ❤️
          </span>
        </div>

        {/* Foreground Floating Animated Text */}
        <motion.div
          animate={shouldReduceMotion ? {} : { y: [-6, 6, -6] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 space-y-4"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-serif-romantic text-4xl sm:text-5xl md:text-7xl font-semibold tracking-tight leading-tight text-stone-100 drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]"
          >
            Happy 4th Anniversary,
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="font-serif-romantic text-5xl sm:text-6xl md:text-8xl font-bold bg-gradient-to-r from-rose-400 via-rose-300 to-amber-200 bg-clip-text text-transparent drop-shadow-lg leading-tight"
          >
            My Love! <span className="inline-block text-rose-500 animate-pulse">❤️</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom hint prompt */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="pb-10 flex flex-col items-center gap-2"
      >
        <motion.p
          animate={shouldReduceMotion ? {} : { opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="font-sans-clean text-sm sm:text-base tracking-widest text-rose-200/80 font-light"
        >
          (Tap anywhere to continue)
        </motion.p>
        
        <div className="w-1.5 h-1.5 rounded-full bg-rose-400/60 animate-ping" />
      </motion.div>
    </motion.div>
  );
}
