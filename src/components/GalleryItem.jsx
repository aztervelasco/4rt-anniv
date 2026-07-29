import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Heart, RotateCw, Sparkles } from 'lucide-react';

export default function GalleryItem({ item, index }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const fallbackSrc = `https://placehold.co/600x600/fecdd3/881337?text=${encodeURIComponent(
    item.alt || 'Our Memory'
  )}`;

  const handleCardClick = () => {
    setIsFlipped((prev) => !prev);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsFlipped((prev) => !prev);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="mb-6 break-inside-avoid"
    >
      {/* 3D Perspective Container */}
      <div
        className={`relative w-full ${item.aspectRatio || 'aspect-[4/5]'} [perspective:1000px] group cursor-pointer select-none`}
        onClick={handleCardClick}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-label={`${item.caption}. ${isFlipped ? 'Showing secret note.' : 'Click to flip card.'}`}
      >
        {/* 3D Rotating Card Inner Element */}
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={
            shouldReduceMotion
              ? { duration: 0.1 }
              : { duration: 0.6, ease: [0.4, 0, 0.2, 1] }
          }
          style={{ transformStyle: 'preserve-3d' }}
          className="relative w-full h-full rounded-2xl shadow-md group-hover:shadow-xl transition-shadow duration-300"
        >
          {/* ================= FRONT FACE ================= */}
          <div
            className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden bg-stone-900 border border-rose-200/60 shadow-sm"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden'
            }}
          >
            {/* Loading Placeholder Skeleton */}
            {!isLoaded && !hasError && (
              <div className="absolute inset-0 bg-stone-200 animate-pulse flex items-center justify-center">
                <Heart className="w-8 h-8 text-rose-300 animate-bounce" />
              </div>
            )}

            {/* Photo */}
            <img
              src={hasError ? fallbackSrc : item.src}
              alt={item.alt || item.caption}
              loading="lazy"
              onLoad={() => setIsLoaded(true)}
              onError={() => {
                setHasError(true);
                setIsLoaded(true);
              }}
              className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                isLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />

            {/* Gradient Scrim Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/20 to-transparent opacity-90 transition-opacity" />

            {/* Flip Affordance Button (Top Right) */}
            <div
              className="absolute top-3 right-3 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-900/75 backdrop-blur-md border border-white/20 text-rose-200 text-xs font-sans-clean shadow-lg group-hover:bg-rose-600 group-hover:text-white transition-all duration-300 min-h-[44px] min-w-[44px] justify-center"
              title="Click to flip card"
            >
              <RotateCw className="w-3.5 h-3.5 animate-spin-slow" />
              <span className="font-semibold text-[11px] uppercase tracking-wider">Flip</span>
            </div>

            {/* Year Badge (Top Left) */}
            <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-rose-950/80 backdrop-blur-md border border-rose-400/30 text-amber-200 text-xs font-serif-romantic font-semibold tracking-wider">
              {item.year}
            </div>

            {/* Front Bottom Caption Overlay */}
            <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-left flex flex-col justify-end">
              <span className="font-serif-romantic text-xs text-rose-300/90 tracking-widest uppercase font-semibold mb-0.5">
                {item.alt}
              </span>
              <h3 className="font-serif-romantic text-xl sm:text-2xl font-bold text-white leading-tight drop-shadow">
                {item.caption}
              </h3>
            </div>
          </div>

          {/* ================= BACK FACE ================= */}
          <div
            className="absolute inset-0 w-full h-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between bg-gradient-to-br from-stone-900 via-rose-950 to-stone-900 border-2 border-rose-400/40 text-stone-100 shadow-2xl overflow-hidden"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)'
            }}
          >
            {/* Ambient glowing radial aura */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-rose-500/20 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-amber-500/15 rounded-full blur-2xl pointer-events-none" />

            {/* Back Top Bar */}
            <div className="flex items-center justify-between z-10 border-b border-rose-800/40 pb-3">
              <div className="flex items-center gap-2 text-rose-300 font-serif-romantic text-sm font-semibold tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Memory Note • {item.year}</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-800/80 text-rose-200 text-xs font-sans-clean border border-rose-500/30 min-h-[44px] min-w-[44px] justify-center">
                <RotateCw className="w-3.5 h-3.5" />
                <span className="font-semibold text-[11px] uppercase tracking-wider">Back</span>
              </div>
            </div>

            {/* Hidden Secret Note */}
            <div className="my-auto py-4 z-10 text-center flex flex-col items-center justify-center">
              <Heart className="w-8 h-8 text-rose-500 fill-rose-500/80 mb-3 animate-pulse" />
              <p className="font-serif-romantic text-lg sm:text-xl font-medium leading-relaxed text-rose-100 italic">
                "{item.hiddenNote}"
              </p>
            </div>

            {/* Back Bottom Footer with Cursive Signature */}
            <div className="pt-3 border-t border-rose-800/40 z-10 flex items-center justify-between text-xs text-rose-300/70 font-sans-clean">
              <span className="truncate">{item.caption}</span>
              <span className="font-script text-xl text-amber-300">
                {item.signature || "Danica & Azter"}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
