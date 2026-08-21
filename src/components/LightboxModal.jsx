import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Heart, Sparkles, Play, Pause } from 'lucide-react';

export default function LightboxModal({ isOpen, onClose, memories, initialIndex = 0 }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isPlayingSlideshow, setIsPlayingSlideshow] = useState(false);

  useEffect(() => {
    setCurrentIndex(initialIndex);
    setIsFlipped(false);
  }, [initialIndex, isOpen]);

  // Slideshow auto-advance timer
  useEffect(() => {
    let timer;
    if (isPlayingSlideshow && isOpen && memories.length > 1) {
      timer = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % memories.length);
        setIsFlipped(false);
      }, 4500);
    }
    return () => clearInterval(timer);
  }, [isPlayingSlideshow, isOpen, memories.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === ' ') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, memories.length]);

  if (!isOpen || !memories || memories.length === 0) return null;

  const current = memories[currentIndex] || memories[0];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % memories.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + memories.length) % memories.length);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/95 backdrop-blur-xl p-4 sm:p-8 select-none">
        {/* Ambient Blurred Background from Current Photo */}
        <div
          className="absolute inset-0 opacity-25 filter blur-3xl scale-125 bg-cover bg-center pointer-events-none transition-all duration-700"
          style={{ backgroundImage: `url(${current.src})` }}
        />

        {/* Top Control Bar */}
        <div className="absolute top-4 inset-x-4 sm:inset-x-8 flex items-center justify-between z-20">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-stone-900/80 border border-rose-500/30 text-rose-300 text-xs font-sans-clean font-semibold">
              {currentIndex + 1} / {memories.length}
            </span>
            <button
              onClick={() => setIsPlayingSlideshow(!isPlayingSlideshow)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-sans-clean font-medium transition-all ${
                isPlayingSlideshow
                  ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/40'
                  : 'bg-stone-900/80 border border-white/20 text-stone-200 hover:bg-rose-950'
              }`}
            >
              {isPlayingSlideshow ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlayingSlideshow ? 'Pause Story' : 'Play Story'}</span>
            </button>
          </div>

          <button
            onClick={onClose}
            aria-label="Close lightbox"
            className="p-2.5 rounded-full bg-stone-900/80 hover:bg-rose-600 text-stone-300 hover:text-white transition-colors cursor-pointer border border-white/10"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Previous Button */}
        {memories.length > 1 && (
          <button
            onClick={handlePrev}
            aria-label="Previous photo"
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-stone-900/80 hover:bg-rose-600 text-stone-200 hover:text-white transition-all z-20 border border-white/10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* Next Button */}
        {memories.length > 1 && (
          <button
            onClick={handleNext}
            aria-label="Next photo"
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-stone-900/80 hover:bg-rose-600 text-stone-200 hover:text-white transition-all z-20 border border-white/10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}

        {/* Main Card View */}
        <div className="relative max-w-2xl w-full max-h-[80vh] flex flex-col items-center justify-center z-10">
          <motion.div
            key={current.id || currentIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="w-full flex flex-col items-center"
          >
            {/* Image / Card Frame */}
            <div
              onClick={() => setIsFlipped(!isFlipped)}
              className="relative w-full max-h-[60vh] aspect-[4/5] sm:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-rose-500/30 cursor-pointer bg-stone-900 flex items-center justify-center"
            >
              {!isFlipped ? (
                <>
                  <img
                    src={current.src}
                    alt={current.caption}
                    className="w-full h-full object-contain bg-black/40"
                  />
                  <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 bg-gradient-to-t from-stone-950 via-stone-950/60 to-transparent text-left">
                    <span className="text-xs font-serif-romantic text-rose-300 uppercase tracking-widest block mb-0.5">
                      {current.year}
                    </span>
                    <h3 className="font-serif-romantic text-xl sm:text-2xl font-bold text-white">
                      {current.caption}
                    </h3>
                  </div>
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-stone-900/80 text-rose-300 text-xs font-sans-clean border border-rose-500/30">
                    Tap to see secret note ✨
                  </div>
                </>
              ) : (
                <div className="w-full h-full p-8 flex flex-col justify-between bg-gradient-to-br from-stone-900 via-rose-950 to-stone-900 text-center">
                  <div className="flex items-center justify-between border-b border-rose-800/40 pb-3">
                    <span className="text-xs font-serif-romantic text-rose-300 uppercase tracking-wider">
                      Secret Love Note • {current.year}
                    </span>
                    <span className="text-xs text-rose-300/80">Tap to see photo</span>
                  </div>
                  <div className="py-6 my-auto">
                    <Heart className="w-10 h-10 text-rose-500 fill-rose-500 mx-auto mb-4 animate-pulse" />
                    <p className="font-serif-romantic text-xl sm:text-2xl italic text-rose-100 leading-relaxed">
                      "{current.hiddenNote}"
                    </p>
                  </div>
                  <div className="pt-3 border-t border-rose-800/40 text-right">
                    <span className="font-script text-2xl text-amber-300">
                      {current.signature || 'Danica & Azter'}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
