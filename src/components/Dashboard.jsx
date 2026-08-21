import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Heart, Calendar, Sparkles, X, Plus, CloudCheck, RefreshCw } from 'lucide-react';
import GalleryItem from './GalleryItem.jsx';
import AddMemoryModal from './AddMemoryModal.jsx';
import FloatingMusicPlayer from './FloatingMusicPlayer.jsx';
import { initialGallery } from '../data/gallery.js';
import { getMemories } from '../services/memoryService.js';

export default function Dashboard({ audioRef }) {
  const shouldReduceMotion = useReducedMotion();

  // Gallery state
  const [galleryItems, setGalleryItems] = useState(initialGallery);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isLoadingMemories, setIsLoadingMemories] = useState(false);

  // Dynamic calculation of Days Together from Anniversary Start Date (Aug 1, 2022)
  const anniversaryStartDate = new Date('2022-08-01T00:00:00');
  const now = new Date();
  const diffTime = Math.abs(now - anniversaryStartDate);
  const daysCount = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  // Fetch memories from Google Apps Script / Local storage on mount
  useEffect(() => {
    async function loadMemories() {
      setIsLoadingMemories(true);
      try {
        const memories = await getMemories();
        if (memories && memories.length > 0) {
          setGalleryItems(memories);
        }
      } catch (err) {
        console.error('Failed to load memories:', err);
      } finally {
        setIsLoadingMemories(false);
      }
    }
    loadMemories();
  }, []);

  const handleAddMemory = (newMemory) => {
    setGalleryItems((prev) => {
      // Avoid duplicate IDs
      const exists = prev.some((item) => item.id === newMemory.id);
      if (exists) return prev;
      return [...prev, newMemory];
    });
  };

  return (
    <motion.div
      key="dashboard-screen"
      initial={{ backgroundColor: '#121212', opacity: 0 }}
      animate={{ backgroundColor: '#fff9fa', opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="min-h-screen w-full text-stone-800 font-sans-clean overflow-y-auto overflow-x-hidden selection:bg-rose-200 selection:text-rose-900 pb-28 relative"
    >
      {/* Top Sticky Accent Divider Line */}
      <div className="sticky top-0 z-40 w-full h-1 bg-gradient-to-r from-rose-400 via-rose-500 to-amber-300 shadow-sm" />

      {/* Hero Header Banner */}
      <header className="relative pt-12 pb-8 px-4 sm:px-6 md:px-12 max-w-5xl mx-auto text-center">
        {/* Ambient background glow */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-72 h-72 bg-rose-200/40 rounded-full blur-3xl pointer-events-none -z-10" />

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100/80 border border-rose-200 text-rose-800 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-4 shadow-sm"
        >
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Anniversary Command Center</span>
          <Sparkles className="w-4 h-4 text-amber-500" />
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="font-serif-romantic text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-stone-900 mb-3"
        >
          Welcome to Our System, Love <span className="inline-block text-rose-500 animate-pulse">❤️</span>
        </motion.h1>

        {/* Subheader */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="font-serif-romantic text-xl sm:text-2xl text-rose-700/80 italic font-medium"
        >
          Year 4 and counting.
        </motion.p>

        {/* Dynamic Days of Love Counter Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-8 inline-flex items-center gap-4 px-6 py-3.5 rounded-2xl glass-card-light shadow-sm border border-rose-200/60 bg-white/75"
        >
          <div className="flex items-center justify-center w-11 h-11 rounded-full bg-gradient-to-br from-rose-500 to-amber-500 text-white shadow-md">
            <Calendar className="w-5 h-5" />
          </div>
          <div className="text-left">
            <div className="font-serif-romantic text-2xl sm:text-3xl font-bold text-stone-900 leading-tight">
              {daysCount.toLocaleString()} Days of Love
            </div>
            <div className="text-xs sm:text-sm text-rose-800/70 font-sans-clean font-medium">
              4 Years • 48 Months • 208 Weeks
            </div>
          </div>
        </motion.div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 space-y-12">
        
        {/* SECTION: Our Memory Scrapbook */}
        <section id="gallery" aria-labelledby="gallery-heading" className="relative pt-4">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-rose-200/60">
            <div>
              <span className="text-xs font-sans-clean uppercase tracking-widest text-rose-500 font-bold block mb-1">
                Memory Archive
              </span>
              <h2 id="gallery-heading" className="font-serif-romantic text-3xl sm:text-4xl font-bold text-stone-900 flex items-center gap-3">
                <span>Our Chronological Scrapbook</span>
                <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
              </h2>
            </div>
            <span className="text-xs sm:text-sm font-medium text-rose-700 bg-rose-50 px-3 py-1 rounded-full border border-rose-200/70">
              Tap card to flip ✨
            </span>
          </div>

          {/* Staggered Masonry Layout (CSS Columns) */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
            {/* Gallery Memory Cards */}
            {galleryItems.map((item, index) => (
              <GalleryItem
                key={item.id || index}
                item={item}
                index={index}
              />
            ))}

            {/* Permanent "+ Add a Memory" Card Slot */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: galleryItems.length * 0.08 }}
              className="mb-6 break-inside-avoid"
            >
              <div
                onClick={() => setIsAddModalOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsAddModalOpen(true);
                  }
                }}
                aria-label="Add a new memory card"
                className="relative w-full aspect-square rounded-2xl border-2 border-dashed border-rose-400/60 hover:border-rose-500 bg-rose-50/40 hover:bg-rose-100/50 p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 group shadow-sm hover:shadow-md select-none"
              >
                <div className="w-14 h-14 rounded-full bg-rose-500/10 group-hover:bg-rose-500 text-rose-500 group-hover:text-white flex items-center justify-center transition-all duration-300 mb-3 shadow-inner">
                  <Plus className="w-7 h-7 stroke-[2.5]" />
                </div>
                <span className="font-serif-romantic text-xl font-bold text-stone-800 group-hover:text-rose-700">
                  Add a Memory
                </span>
                <span className="font-sans-clean text-xs text-rose-500/80 mt-1 font-medium">
                  Upload photo & secret note
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Closing Love Note Section */}
        <section className="bg-gradient-to-br from-rose-50 via-white to-amber-50 rounded-3xl p-6 sm:p-10 border border-rose-200/70 shadow-sm text-center relative overflow-hidden my-12">
          <div className="max-w-2xl mx-auto relative z-10">
            <Heart className="w-10 h-10 text-rose-500 fill-rose-500 mx-auto mb-3 animate-bounce" />
            <h3 className="font-serif-romantic text-2xl sm:text-3xl font-bold text-stone-900 mb-2">
              Here's to many more years together!
            </h3>
            <p className="font-sans-clean text-stone-600 text-sm sm:text-base leading-relaxed mb-6">
              Thank you for being my constant home, my favorite laughter, and my best decision every single day. Happy 4th Anniversary, Danica!
            </p>
            <div className="font-script text-3xl sm:text-4xl text-rose-600">
              Always & Forever, Yours ❤️
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="w-full py-8 border-t border-rose-200/60 bg-white/50 text-center text-xs text-stone-500 font-sans-clean mt-12">
        <p>Crafted with love for Danica • 4th Anniversary Celebration</p>
      </footer>

      {/* Floating Music Player */}
      <FloatingMusicPlayer audioRef={audioRef} />

      {/* Add Memory Modal */}
      <AddMemoryModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleAddMemory}
      />
    </motion.div>
  );
}
