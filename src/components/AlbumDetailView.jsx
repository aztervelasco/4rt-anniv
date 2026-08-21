import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, Play, Heart, Sparkles, Folder, Calendar } from 'lucide-react';
import GalleryItem from './GalleryItem.jsx';
import ImportMemoryModal from './ImportMemoryModal.jsx';
import LightboxModal from './LightboxModal.jsx';

export default function AlbumDetailView({ album, memories, onBack, onMemorySaved }) {
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const albumMemories = memories.filter((m) => m.albumId === album.id);

  const handleOpenLightbox = (index) => {
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="min-h-screen w-full text-stone-800 font-sans-clean overflow-y-auto pb-28"
    >
      {/* Top Navigation Bar */}
      <div className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-rose-200/60 px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-xs">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 font-sans-clean font-semibold text-sm transition-all cursor-pointer min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>

        <div className="flex items-center gap-2">
          {albumMemories.length > 0 && (
            <button
              onClick={() => handleOpenLightbox(0)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-rose-200 font-sans-clean text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-sm min-h-[44px]"
            >
              <Play className="w-3.5 h-3.5 fill-rose-300 text-rose-300" />
              <span>Play Story</span>
            </button>
          )}

          <button
            onClick={() => setIsImportModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-gold-gradient text-stone-950 font-sans-clean text-xs sm:text-sm font-bold shadow-md hover:shadow-rose-400/30 active:scale-98 transition-all cursor-pointer min-h-[44px]"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Add Photo</span>
          </button>
        </div>
      </div>

      {/* Album Hero Header */}
      <header className="relative pt-8 pb-6 px-4 sm:px-6 md:px-12 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-100/80 border border-rose-200 text-rose-800 text-xs font-semibold uppercase tracking-wider mb-3">
          <Calendar className="w-3.5 h-3.5 text-rose-500" />
          <span>{album.year || 'Special Collection'}</span>
          <span>•</span>
          <span>{albumMemories.length} {albumMemories.length === 1 ? 'Memory' : 'Memories'}</span>
        </div>

        <h1 className="font-serif-romantic text-3xl sm:text-4xl md:text-5xl font-bold text-stone-900 mb-2">
          {album.title}
        </h1>

        {album.description && (
          <p className="font-sans-clean text-sm sm:text-base text-rose-800/80 max-w-2xl mx-auto italic font-medium">
            "{album.description}"
          </p>
        )}
      </header>

      {/* Photo Scrapbook Masonry Grid */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-4">
        {albumMemories.length === 0 ? (
          <div className="py-16 text-center border-2 border-dashed border-rose-300/60 rounded-3xl bg-rose-50/30 max-w-xl mx-auto p-8">
            <Folder className="w-12 h-12 text-rose-300 mx-auto mb-3" />
            <h3 className="font-serif-romantic text-xl font-bold text-stone-800 mb-1">
              No photos in this album yet
            </h3>
            <p className="font-sans-clean text-xs text-stone-500 mb-5">
              Start building this chapter by importing your first photo to Google Drive.
            </p>
            <button
              onClick={() => setIsImportModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-rose-gold-gradient text-stone-950 font-sans-clean font-bold text-sm shadow-md"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Import First Photo</span>
            </button>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
            {albumMemories.map((item, index) => (
              <div key={item.id || index} onClick={() => handleOpenLightbox(index)}>
                <GalleryItem item={item} index={index} />
              </div>
            ))}

            {/* Permanent "+ Add Photo" slot */}
            <div className="mb-6 break-inside-avoid">
              <div
                onClick={() => setIsImportModalOpen(true)}
                role="button"
                tabIndex={0}
                className="w-full aspect-square rounded-2xl border-2 border-dashed border-rose-400/60 hover:border-rose-500 bg-rose-50/40 hover:bg-rose-100/50 p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 group shadow-sm select-none"
              >
                <div className="w-12 h-12 rounded-full bg-rose-500/10 group-hover:bg-rose-500 text-rose-500 group-hover:text-white flex items-center justify-center transition-all mb-2">
                  <Plus className="w-6 h-6 stroke-[2.5]" />
                </div>
                <span className="font-serif-romantic text-lg font-bold text-stone-800 group-hover:text-rose-700">
                  Import Photo
                </span>
                <span className="text-xs text-rose-500/80 mt-0.5">Add to this album</span>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      <ImportMemoryModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        album={album}
        onMemorySaved={onMemorySaved}
      />

      <LightboxModal
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        memories={albumMemories}
        initialIndex={lightboxIndex}
      />
    </motion.div>
  );
}
