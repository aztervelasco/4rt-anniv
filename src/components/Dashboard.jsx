import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Heart,
  Calendar,
  Sparkles,
  FolderPlus,
  Folder,
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  Music,
  Compass,
  Smile
} from 'lucide-react';
import FloatingMusicPlayer from './FloatingMusicPlayer.jsx';
import CreateAlbumModal from './CreateAlbumModal.jsx';
import AlbumDetailView from './AlbumDetailView.jsx';
import LightboxModal from './LightboxModal.jsx';
import { getGalleryData } from '../services/memoryService.js';
import { relationshipMilestones, coupleBucketList } from '../data/gallery.js';

export default function Dashboard({ audioRef }) {
  const [albums, setAlbums] = useState([]);
  const [memories, setMemories] = useState([]);
  const [activeAlbum, setActiveAlbum] = useState(null);
  const [isCreateAlbumOpen, setIsCreateAlbumOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [bucketList, setBucketList] = useState(coupleBucketList);

  // Dynamic calculation of Days Together from Anniversary Start Date (Aug 1, 2022)
  const anniversaryStartDate = new Date('2022-08-01T00:00:00');
  const now = new Date();
  const diffTime = Math.abs(now - anniversaryStartDate);
  const daysCount = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const monthsCount = Math.floor(daysCount / 30.4375);
  const weeksCount = Math.floor(daysCount / 7);

  // Load Gallery Data (Google Apps Script + Local storage fallback)
  useEffect(() => {
    async function loadData() {
      try {
        const data = await getGalleryData();
        if (data.albums) setAlbums(data.albums);
        if (data.memories) setMemories(data.memories);
      } catch (err) {
        console.error('Failed to load gallery data:', err);
      }
    }
    loadData();
  }, []);

  const handleAlbumCreated = (newAlbum) => {
    setAlbums((prev) => [...prev, newAlbum]);
  };

  const handleMemorySaved = (newMemory) => {
    setMemories((prev) => {
      const exists = prev.some((m) => m.id === newMemory.id);
      if (exists) return prev;
      return [...prev, newMemory];
    });
  };

  const toggleBucketItem = (id) => {
    setBucketList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  // If user clicked into a specific album, show the Album Detail View
  if (activeAlbum) {
    return (
      <div className="min-h-screen bg-[#fff9fa] relative selection:bg-rose-200 selection:text-rose-900">
        <div className="sticky top-0 z-50 w-full h-1 bg-gradient-to-r from-rose-400 via-rose-500 to-amber-300 shadow-sm" />
        <AlbumDetailView
          album={activeAlbum}
          memories={memories}
          onBack={() => setActiveAlbum(null)}
          onMemorySaved={handleMemorySaved}
        />
        <FloatingMusicPlayer audioRef={audioRef} />
      </div>
    );
  }

  return (
    <motion.div
      key="dashboard-screen"
      initial={{ backgroundColor: '#121212', opacity: 0 }}
      animate={{ backgroundColor: '#fff9fa', opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="min-h-screen w-full text-stone-800 font-sans-clean overflow-y-auto overflow-x-hidden selection:bg-rose-200 selection:text-rose-900 pb-28 relative"
    >
      {/* Top Sticky Accent Line */}
      <div className="sticky top-0 z-40 w-full h-1 bg-gradient-to-r from-rose-400 via-rose-500 to-amber-300 shadow-sm" />

      {/* ========================================================
          SECTION 1: HERO & SHOWCASE US
          ======================================================== */}
      <header className="relative pt-12 pb-8 px-4 sm:px-6 md:px-12 max-w-5xl mx-auto text-center">
        {/* Ambient Glow */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-80 h-80 bg-rose-200/40 rounded-full blur-3xl pointer-events-none -z-10" />

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100/80 border border-rose-200 text-rose-800 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-4 shadow-xs"
        >
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Anniversary Command Center</span>
          <Sparkles className="w-4 h-4 text-amber-500" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="font-serif-romantic text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-stone-900 mb-3"
        >
          Welcome to Our System, Love <span className="inline-block text-rose-500 animate-pulse">❤️</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="font-serif-romantic text-xl sm:text-2xl text-rose-700/80 italic font-medium"
        >
          Danica & Azter • Year 4 and counting.
        </motion.p>

        {/* Dynamic Days of Love Counter Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-8 inline-flex flex-wrap items-center justify-center gap-6 px-8 py-4 rounded-3xl glass-card-light shadow-sm border border-rose-200/60 bg-white/80"
        >
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500 to-amber-500 text-white shadow-md">
              <Calendar className="w-6 h-6" />
            </div>
            <div className="text-left">
              <div className="font-serif-romantic text-3xl font-bold text-stone-900 leading-tight">
                {daysCount.toLocaleString()} Days
              </div>
              <div className="text-xs text-rose-800/70 font-semibold uppercase tracking-wider">
                Together in Love
              </div>
            </div>
          </div>

          <div className="hidden sm:block h-10 w-px bg-rose-200" />

          {/* Secondary Quick Stats */}
          <div className="flex items-center gap-6 text-left text-xs font-sans-clean text-stone-600">
            <div>
              <div className="font-serif-romantic text-xl font-bold text-stone-900">{monthsCount}</div>
              <div className="text-rose-700/70 font-medium">Months</div>
            </div>
            <div>
              <div className="font-serif-romantic text-xl font-bold text-stone-900">{weeksCount}</div>
              <div className="text-rose-700/70 font-medium">Weeks</div>
            </div>
            <div>
              <div className="font-serif-romantic text-xl font-bold text-stone-900">{memories.length}</div>
              <div className="text-rose-700/70 font-medium">Memories</div>
            </div>
          </div>
        </motion.div>
      </header>

      {/* ========================================================
          MAIN CONTENT
          ======================================================== */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 space-y-16 mt-8">

        {/* ========================================================
            SECTION 2: OUR CHAPTERS & ALBUMS
            ======================================================== */}
        <section id="albums" className="relative">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-3 border-b border-rose-200/60">
            <div>
              <span className="text-xs font-sans-clean uppercase tracking-widest text-rose-500 font-bold block mb-1">
                Memory Collections
              </span>
              <h2 className="font-serif-romantic text-3xl sm:text-4xl font-bold text-stone-900 flex items-center gap-3">
                <span>Our Story in Albums</span>
                <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
              </h2>
            </div>

            <button
              onClick={() => setIsCreateAlbumOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-rose-gold-gradient text-stone-950 font-sans-clean font-bold text-sm shadow-md hover:shadow-rose-400/30 active:scale-98 transition-all cursor-pointer self-start sm:self-auto min-h-[44px]"
            >
              <FolderPlus className="w-4 h-4 stroke-[2.5]" />
              <span>Create New Album</span>
            </button>
          </div>

          {/* Albums Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {albums.map((album, index) => {
              const albumPhotoCount = memories.filter((m) => m.albumId === album.id).length;
              return (
                <motion.div
                  key={album.id || index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  onClick={() => setActiveAlbum(album)}
                  role="button"
                  tabIndex={0}
                  className="group relative rounded-3xl overflow-hidden bg-white border border-rose-200/70 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
                >
                  {/* Album Cover Photo */}
                  <div className="relative w-full aspect-[4/3] bg-stone-900 overflow-hidden">
                    <img
                      src={album.coverUrl || '/images/photo1.jpg'}
                      alt={album.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />
                    
                    {/* Year badge */}
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-stone-950/70 backdrop-blur-md text-amber-200 font-serif-romantic text-xs font-semibold border border-white/10">
                      {album.year}
                    </div>

                    {/* Photo count badge */}
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-stone-950/70 backdrop-blur-md text-rose-200 font-sans-clean text-xs font-medium border border-white/10">
                      {albumPhotoCount} {albumPhotoCount === 1 ? 'photo' : 'photos'}
                    </div>

                    {/* Title on cover */}
                    <div className="absolute bottom-3 inset-x-3 text-left">
                      <h3 className="font-serif-romantic text-lg font-bold text-white leading-tight drop-shadow-md">
                        {album.title}
                      </h3>
                    </div>
                  </div>

                  {/* Album Body / Description */}
                  <div className="p-4 text-left flex flex-col justify-between flex-1">
                    <p className="font-sans-clean text-xs text-stone-600 line-clamp-2 mb-3">
                      {album.description || 'View all photos and secret notes in this chapter.'}
                    </p>

                    <div className="flex items-center justify-between text-xs font-semibold text-rose-600 group-hover:text-rose-700 pt-2 border-t border-rose-100">
                      <span>Open Album</span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Permanent "+ Create Album" Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: albums.length * 0.08 }}
              onClick={() => setIsCreateAlbumOpen(true)}
              role="button"
              tabIndex={0}
              className="rounded-3xl border-2 border-dashed border-rose-300/70 hover:border-rose-500 bg-rose-50/40 hover:bg-rose-100/50 p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 group min-h-[260px]"
            >
              <div className="w-14 h-14 rounded-full bg-rose-500/10 group-hover:bg-rose-500 text-rose-500 group-hover:text-white flex items-center justify-center transition-all duration-300 mb-3 shadow-inner">
                <FolderPlus className="w-7 h-7 stroke-[2.5]" />
              </div>
              <span className="font-serif-romantic text-lg font-bold text-stone-800 group-hover:text-rose-700">
                New Album
              </span>
              <span className="font-sans-clean text-xs text-rose-500/80 mt-1 font-medium">
                Create a folder for trips & dates
              </span>
            </motion.div>
          </div>
        </section>

        {/* ========================================================
            SECTION 3: OUR MILESTONES TIMELINE
            ======================================================== */}
        <section id="timeline" className="relative pt-4">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-sans-clean uppercase tracking-widest text-rose-500 font-bold block mb-1">
              The Journey
            </span>
            <h2 className="font-serif-romantic text-3xl sm:text-4xl font-bold text-stone-900">
              Our 4-Year Milestone Timeline
            </h2>
            <p className="font-sans-clean text-xs sm:text-sm text-stone-600 mt-2">
              From our very first conversations to building our future together.
            </p>
          </div>

          <div className="relative max-w-3xl mx-auto pl-6 sm:pl-0">
            {/* Timeline Vertical Line */}
            <div className="absolute left-6 sm:left-1/2 top-4 bottom-4 -translate-x-1/2 w-0.5 bg-gradient-to-b from-rose-300 via-rose-400 to-amber-300" />

            <div className="space-y-8">
              {relationshipMilestones.map((milestone, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <motion.div
                    key={milestone.year || idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className={`relative flex flex-col sm:flex-row items-start sm:items-center ${
                      isEven ? 'sm:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Content Card */}
                    <div className="w-full sm:w-[45%] pl-8 sm:pl-0">
                      <div className="p-5 rounded-2xl bg-white border border-rose-200/70 shadow-sm hover:shadow-md transition-shadow text-left">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-xs font-sans-clean font-bold uppercase tracking-wider text-rose-600">
                            {milestone.date}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-rose-50 text-[11px] font-serif-romantic font-semibold text-rose-800 border border-rose-200/60">
                            {milestone.year}
                          </span>
                        </div>
                        <h3 className="font-serif-romantic text-lg font-bold text-stone-900 mb-1">
                          {milestone.title}
                        </h3>
                        <p className="font-sans-clean text-xs text-stone-600 leading-relaxed">
                          {milestone.description}
                        </p>
                      </div>
                    </div>

                    {/* Milestone Center Node */}
                    <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-br from-rose-500 to-amber-400 border-4 border-white shadow-md flex items-center justify-center z-10" />

                    <div className="hidden sm:block sm:w-[45%]" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 4: FUTURE BUCKET LIST & DREAMS
            ======================================================== */}
        <section id="bucket-list" className="relative pt-4">
          <div className="bg-gradient-to-br from-rose-50 via-white to-amber-50 rounded-3xl p-6 sm:p-10 border border-rose-200/70 shadow-sm">
            <div className="text-center max-w-xl mx-auto mb-8">
              <Compass className="w-8 h-8 text-rose-500 mx-auto mb-2" />
              <h2 className="font-serif-romantic text-2xl sm:text-3xl font-bold text-stone-900">
                Our Future Bucket List & Dreams ✨
              </h2>
              <p className="font-sans-clean text-xs text-stone-600 mt-1">
                Adventures, dreams, and milestones we are working towards together.
              </p>
            </div>

            <div className="max-w-2xl mx-auto space-y-3">
              {bucketList.map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleBucketItem(item.id)}
                  role="button"
                  tabIndex={0}
                  className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center gap-3.5 select-none ${
                    item.completed
                      ? 'bg-rose-100/50 border-rose-300 text-stone-500 line-through'
                      : 'bg-white border-rose-200 hover:border-rose-400 shadow-xs'
                  }`}
                >
                  {item.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-rose-600 shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-rose-400 shrink-0" />
                  )}
                  <span className="font-sans-clean text-sm font-medium text-stone-800">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================
            CLOSING LOVE NOTE
            ======================================================== */}
        <section className="text-center py-8">
          <Heart className="w-10 h-10 text-rose-500 fill-rose-500 mx-auto mb-3 animate-bounce" />
          <h3 className="font-serif-romantic text-2xl sm:text-3xl font-bold text-stone-900 mb-2">
            Happy 4th Anniversary, My Danica!
          </h3>
          <p className="font-sans-clean text-stone-600 text-sm max-w-md mx-auto leading-relaxed mb-4">
            Thank you for being my constant home, my favorite laughter, and my best decision every single day.
          </p>
          <div className="font-script text-3xl text-rose-600">
            Always & Forever, Azter ❤️
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="w-full py-8 border-t border-rose-200/60 bg-white/50 text-center text-xs text-stone-500 font-sans-clean mt-12">
        <p>Crafted with love for Danica • 4th Anniversary Celebration</p>
      </footer>

      {/* Floating Music Player */}
      <FloatingMusicPlayer audioRef={audioRef} />

      {/* Create Album Modal */}
      <CreateAlbumModal
        isOpen={isCreateAlbumOpen}
        onClose={() => setIsCreateAlbumOpen(false)}
        onAlbumCreated={handleAlbumCreated}
      />
    </motion.div>
  );
}
