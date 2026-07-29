import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';

export default function MessageScreen({ onNext }) {
  const shouldReduceMotion = useReducedMotion();

  const paragraphs = [
    "Hi Danica, my love.",
    "Hi Love, Happy 4th Anniversary, mahal!!!. Apat na taon na love, pero every single day with you still feels like my favorite adventure. Sobrang saya ko sa panibagong taon na nabuo natin mahal, at araw-araw kong ipinagdarasal na hindi tayo mapagod magbilang ng mga susunod pang anniversaries. ",
    "Thank you for being my home, Danica. I love you always, in every version of us."
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.35,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <motion.div
      key="message-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 sm:p-6 bg-[#121212] text-stone-100 overflow-y-auto"
    >
      {/* Soft dark background ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-rose-950/30 via-[#121212] to-[#121212] pointer-events-none" />

      {/* Main Glassmorphic Card Container */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-xl p-6 sm:p-10 rounded-2xl glass-card-dark shadow-[0_15px_40px_rgba(0,0,0,0.6)] my-auto"
      >
        {/* Decorative corner accent */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-stone-900 border border-rose-500/30 text-rose-300 text-xs font-sans-clean tracking-widest uppercase flex items-center gap-1.5 shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>A Note For You</span>
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
        </div>

        {/* Staggered Paragraph Container */}
        <motion.div
          variants={shouldReduceMotion ? {} : containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6 text-left pt-2 font-serif-romantic"
        >
          {paragraphs.map((paragraph, index) => (
            <motion.p
              key={index}
              variants={shouldReduceMotion ? {} : itemVariants}
              className={`whitespace-pre-line leading-relaxed ${index === 0
                ? "text-2xl sm:text-3xl font-bold text-rose-200"
                : index === paragraphs.length - 1
                  ? "text-xl sm:text-2xl font-semibold text-amber-200/90 pt-2 border-t border-rose-900/30"
                  : "text-lg sm:text-xl text-stone-200/90 font-normal"
                }`}
            >
              {paragraph}
            </motion.p>
          ))}
        </motion.div>

        {/* Prominent CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="mt-10 pt-4 flex justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 0 25px rgba(244,63,94,0.5)' }}
            whileTap={{ scale: 0.97 }}
            onClick={onNext}
            aria-label="See What's Next"
            className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-rose-gold-gradient text-stone-950 font-sans-clean font-bold text-base sm:text-lg tracking-wide shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
          >
            {/* Button Shine overlay */}
            <span className="absolute inset-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />

            <Heart className="w-5 h-5 fill-stone-950 text-stone-950 animate-pulse" />
            <span>See What's Next</span>
            <ArrowRight className="w-5 h-5 text-stone-950 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Decorative footer label */}
      <div className="relative z-10 mt-6 text-xs text-rose-300/40 font-sans-clean tracking-widest uppercase">
        Danica & Client • August 2026
      </div>
    </motion.div>
  );
}
