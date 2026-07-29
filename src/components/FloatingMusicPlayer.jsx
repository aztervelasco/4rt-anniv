import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Play, Pause, Music } from 'lucide-react';

export default function FloatingMusicPlayer({ audioRef }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const audio = audioRef?.current;
    if (!audio) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    // Sync initial state
    setIsPlaying(!audio.paused);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, [audioRef]);

  const togglePlay = () => {
    const audio = audioRef?.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play().catch((err) => {
        console.log('Autoplay / playback blocked by browser:', err);
      });
    } else {
      audio.pause();
    }
  };

  return (
    <motion.aside
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      aria-label="Background music player"
      className="fixed bottom-6 right-4 sm:right-6 z-40 flex items-center gap-3 p-2 pr-4 rounded-full bg-stone-900/90 text-stone-100 backdrop-blur-md border border-rose-500/30 shadow-[0_10px_25px_rgba(0,0,0,0.4)] select-none"
    >
      {/* Vinyl Record Disk Button */}
      <button
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        className="relative flex items-center justify-center w-12 h-12 rounded-full bg-stone-950 border border-stone-700 shadow-md cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-500 min-w-[44px] min-h-[44px]"
      >
        {/* Spinning Disk */}
        <motion.div
          animate={isPlaying && !shouldReduceMotion ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="relative w-full h-full rounded-full flex items-center justify-center bg-[radial-gradient(circle_at_center,_#262626_30%,_#171717_60%,_#0a0a0a_100%)] p-1"
        >
          {/* Concentric Grooves */}
          <div className="w-full h-full rounded-full border border-stone-700/50 flex items-center justify-center">
            <div className="w-3/4 h-3/4 rounded-full border border-stone-800 flex items-center justify-center">
              {/* Center Label */}
              <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-rose-600 to-amber-400 flex items-center justify-center shadow-inner">
                <div className="w-1.5 h-1.5 rounded-full bg-stone-950" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Center Overlay Play/Pause Icon */}
        <div className="absolute inset-0 flex items-center justify-center bg-stone-950/40 rounded-full text-white">
          {isPlaying ? (
            <Pause className="w-4 h-4 text-rose-300 drop-shadow" />
          ) : (
            <Play className="w-4 h-4 text-amber-300 ml-0.5 drop-shadow" />
          )}
        </div>
      </button>

      {/* Text Label */}
      <div className="flex flex-col text-left">
        <div className="flex items-center gap-1.5">
          <Music className={`w-3.5 h-3.5 ${isPlaying ? 'text-rose-400 animate-pulse' : 'text-stone-500'}`} />
          <span className="font-serif-romantic text-xs sm:text-sm font-semibold tracking-wide text-rose-100">
            {isPlaying ? 'Playing our song...' : 'Music Paused'}
          </span>
        </div>
        <span className="font-sans-clean text-[10px] text-rose-300/60 uppercase tracking-widest">
          Year 4 Playlist
        </span>
      </div>
    </motion.aside>
  );
}
