import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, Sparkles, Loader2, CloudUpload, AlertCircle } from 'lucide-react';
import { compressAndProcessImage } from '../utils/imageCompressor.js';
import { saveMemoryToAlbum } from '../services/memoryService.js';

export default function ImportMemoryModal({ isOpen, onClose, album, onMemorySaved }) {
  const currentYear = album?.year || new Date().getFullYear().toString();

  const [photoBase64, setPhotoBase64] = useState('');
  const [photoPreview, setPhotoPreview] = useState('');
  const [aspectRatio, setAspectRatio] = useState('aspect-square');
  const [caption, setCaption] = useState('');
  const [year, setYear] = useState(currentYear);
  const [hiddenNote, setHiddenNote] = useState('');
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setErrorMsg('');
      setIsProcessingImage(true);
      try {
        const compressed = await compressAndProcessImage(file);
        setPhotoBase64(compressed.base64);
        setPhotoPreview(compressed.base64);
        setAspectRatio(compressed.aspectRatio);
      } catch (err) {
        console.error(err);
        setErrorMsg('Failed to process image. Please try another photo.');
      } finally {
        setIsProcessingImage(false);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!photoBase64) {
      setErrorMsg('Please select a photo to import.');
      return;
    }
    if (!hiddenNote.trim()) {
      setErrorMsg('Please write a secret note for the back of the card.');
      return;
    }

    setIsUploading(true);
    setErrorMsg('');

    try {
      const result = await saveMemoryToAlbum({
        albumId: album?.id || 'album_2025',
        imageBase64: photoBase64,
        caption: caption.trim() || 'Special Memory',
        year: year.trim() || currentYear,
        hiddenNote: hiddenNote.trim(),
        aspectRatio,
        signature: 'Danica & Azter'
      });

      if (result.memory) {
        onMemorySaved(result.memory);
        handleReset();
        onClose();
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Error saving photo. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleReset = () => {
    setPhotoBase64('');
    setPhotoPreview('');
    setAspectRatio('aspect-square');
    setCaption('');
    setYear(album?.year || new Date().getFullYear().toString());
    setHiddenNote('');
    setErrorMsg('');
    setIsUploading(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={isUploading ? undefined : onClose}
          className="fixed inset-0 bg-stone-950/80 backdrop-blur-sm cursor-pointer"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-lg bg-stone-900 rounded-3xl p-6 sm:p-8 border border-rose-500/30 text-stone-100 shadow-2xl z-10 max-h-[90vh] overflow-y-auto my-auto"
        >
          <button
            onClick={onClose}
            disabled={isUploading}
            aria-label="Close modal"
            className="absolute top-4 right-4 p-2.5 rounded-full bg-stone-800 hover:bg-rose-600 text-stone-300 hover:text-white transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-left mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-950 border border-rose-500/30 text-rose-300 text-xs font-sans-clean font-semibold tracking-wider uppercase mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Import to {album?.title || 'Album'}</span>
            </div>
            <h2 className="font-serif-romantic text-2xl sm:text-3xl font-bold text-white">
              Add Photo to Album
            </h2>
            <p className="font-sans-clean text-xs text-rose-200/70 mt-1">
              Uploads photo to Google Drive and adds a secret flip note to this chapter.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-sans-clean font-semibold uppercase tracking-wider text-rose-200 mb-2">
                Photo *
              </label>
              <div className="relative group rounded-2xl border-2 border-dashed border-rose-500/40 hover:border-rose-400 bg-stone-950/60 p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-colors min-h-[160px]">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  disabled={isUploading || isProcessingImage}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                />

                {isProcessingImage ? (
                  <div className="flex flex-col items-center gap-2 py-6">
                    <Loader2 className="w-8 h-8 text-rose-400 animate-spin" />
                    <span className="text-xs text-stone-300">Optimizing photo...</span>
                  </div>
                ) : photoPreview ? (
                  <div className="relative w-full h-40 rounded-xl overflow-hidden shadow-md">
                    <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-stone-950/50 flex items-center justify-center text-white text-xs font-medium">
                      Tap to replace photo
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2 py-4">
                    <div className="p-3 rounded-full bg-rose-950/80 text-rose-400">
                      <Upload className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-semibold text-rose-200">Tap to select photo</span>
                    <span className="text-xs text-stone-400">Saved permanently to your Google Drive</span>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-sans-clean font-semibold uppercase tracking-wider text-rose-200 mb-1.5">
                  Caption
                </label>
                <input
                  type="text"
                  value={caption}
                  disabled={isUploading}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="e.g. Sunset by the beach"
                  className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-rose-500/30 text-white focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm font-sans-clean"
                />
              </div>

              <div>
                <label className="block text-xs font-sans-clean font-semibold uppercase tracking-wider text-rose-200 mb-1.5">
                  Year
                </label>
                <input
                  type="text"
                  value={year}
                  disabled={isUploading}
                  onChange={(e) => setYear(e.target.value)}
                  placeholder="e.g. 2026"
                  className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-rose-500/30 text-white focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm font-sans-clean"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-sans-clean font-semibold uppercase tracking-wider text-rose-200 mb-1.5">
                Secret Note (Back of Card) *
              </label>
              <textarea
                rows={3}
                value={hiddenNote}
                disabled={isUploading}
                onChange={(e) => setHiddenNote(e.target.value)}
                placeholder="Write a sweet secret memory message for Danica..."
                className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-rose-500/30 text-white focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm font-sans-clean resize-none"
              />
            </div>

            {errorMsg && (
              <p className="text-xs text-rose-300 bg-rose-950/60 p-2.5 rounded-lg border border-rose-500/30 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{errorMsg}</span>
              </p>
            )}

            <div className="pt-3">
              <button
                type="submit"
                disabled={isUploading || isProcessingImage}
                className="w-full py-3.5 px-6 rounded-2xl bg-rose-gold-gradient text-stone-950 font-sans-clean font-bold text-base shadow-lg hover:shadow-rose-500/30 active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2 min-h-[44px] disabled:opacity-75"
              >
                {isUploading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Uploading to Google Drive...</span>
                  </>
                ) : (
                  <>
                    <CloudUpload className="w-5 h-5 stroke-[2.5]" />
                    <span>Save to {album?.title || 'Album'}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
