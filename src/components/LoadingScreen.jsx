import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

export default function LoadingScreen({ onComplete }) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      key="loading-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#121212] text-stone-100 overflow-hidden select-none"
    >
      {/* Background ambient radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-rose-900/20 via-transparent to-transparent pointer-events-none" />

      {/* Floating background ambient sparkles */}
      {!shouldReduceMotion && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-rose-300/20"
              initial={{
                x: Math.random() * 100 - 50 + '%',
                y: '100%',
                opacity: 0,
                scale: 0.5
              }}
              animate={{
                y: '-20%',
                opacity: [0, 0.6, 0],
                scale: [0.5, 1, 0.8]
              }}
              transition={{
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: i * 0.5,
                ease: 'easeInOut'
              }}
              style={{ left: `${15 + i * 15}%` }}
            >
              <Sparkles size={16 + (i % 3) * 8} />
            </motion.div>
          ))}
        </div>
      )}

      {/* Center Pulsing Heart + Glowing Ring Container */}
      <div className="relative flex items-center justify-center mb-8">
        {/* Outer glowing ring */}
        <motion.div
          className="absolute w-28 h-28 rounded-full border border-rose-500/30 shadow-[0_0_30px_rgba(244,63,94,0.2)]"
          animate={shouldReduceMotion ? {} : { rotate: 360, scale: [1, 1.05, 1] }}
          transition={{
            rotate: { duration: 8, repeat: Infinity, ease: "linear" },
            scale: { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
          }}
        />

        <motion.div
          className="absolute w-36 h-36 rounded-full border border-amber-400/20 shadow-[0_0_40px_rgba(251,191,36,0.15)]"
          animate={shouldReduceMotion ? {} : { rotate: -360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        />

        {/* Pulsing Heart Icon */}
        <motion.div
          animate={shouldReduceMotion ? {} : { scale: [1, 1.15, 1] }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative z-10 p-5 rounded-full bg-gradient-to-br from-rose-950/80 to-stone-900 border border-rose-500/30 shadow-[0_0_25px_rgba(225,29,72,0.4)]"
        >
          <Heart className="w-12 h-12 text-rose-500 fill-rose-500/80 drop-shadow-[0_0_12px_rgba(244,63,94,0.8)]" />
        </motion.div>
      </div>

      {/* Text below: "Preparing something special..." */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="flex flex-col items-center gap-2"
      >
        <p className="font-serif-romantic text-xl md:text-2xl tracking-wide text-rose-100/90 font-medium">
          Preparing something special
          <motion.span
            animate={shouldReduceMotion ? {} : { opacity: [0, 1, 0] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          >
            ...
          </motion.span>
        </p>
        <p className="font-sans-clean text-xs text-rose-300/50 uppercase tracking-[0.25em]">
          For Danica • Year 4
        </p>
      </motion.div>

      {/* Bottom subtle line loader bar */}
      <div className="absolute bottom-12 w-48 h-1 bg-stone-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-rose-500 via-rose-400 to-amber-300 rounded-full"
          initial={{ x: '-100%' }}
          animate={{ x: '0%' }}
          transition={{ duration: 3.5, ease: "linear" }}
        />
      </div>
    </motion.div>
  );
}
