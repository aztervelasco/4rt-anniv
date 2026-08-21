import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FolderPlus, Upload, Sparkles, Loader2, Image as ImageIcon } from 'lucide-react';
import { compressAndProcessImage } from '../utils/imageCompressor.js';
import { createAlbumInCloud } from '../services/memoryService.js';

export default function CreateAlbumModal({ isOpen, onClose, onAlbumCreated }) {
  const currentYear = new Date().getFullYear().toString();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [year, setYear] = useState(currentYear);
  const [coverBase64, setCoverBase64] = useState('');
  const [coverPreview, setCoverPreview] = useState('');
  const [isProcessingCover, setIsProcessingCover] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCoverChange = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setErrorMsg('');
      setIsProcessingCover(true);
      try {
        const compressed = await compressAndProcessImage(file);
        setCoverBase64(compressed.base64);
        setCoverPreview(compressed.base64);
      } catch (err) {
        console.error(err);
        setErrorMsg('Failed to process cover image.');
      } finally {
        setIsProcessingCover(false);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('Please enter an album title.');
      return;
    }

    setIsSaving(true);
    setErrorMsg('');

    try {
      const result = await createAlbumInCloud({
        title: title.trim(),
        description: description.trim(),
        year: year.trim() || currentYear,
        coverBase64,
        coverUrl: coverBase64 || '/images/photo1.jpg'
      });

      if (result.album) {
        onAlbumCreated(result.album);
        handleReset();
        onClose();
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to create album. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    setTitle('');
    setDescription('');
    setYear(currentYear);
    setCoverBase64('');
    setCoverPreview('');
    setErrorMsg('');
    setIsSaving(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={isSaving ? undefined : onClose}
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
            disabled={isSaving}
            aria-label="Close modal"
            className="absolute top-4 right-4 p-2.5 rounded-full bg-stone-800 hover:bg-rose-600 text-stone-300 hover:text-white transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-left mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-950 border border-rose-500/30 text-rose-300 text-xs font-sans-clean font-semibold tracking-wider uppercase mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>New Chapter / Album</span>
            </div>
            <h2 className="font-serif-romantic text-2xl sm:text-3xl font-bold text-white">
              Create Memory Album
            </h2>
            <p className="font-sans-clean text-xs text-rose-200/70 mt-1">
              Add a new collection folder to organize your favorite moments.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-sans-clean font-semibold uppercase tracking-wider text-rose-200 mb-1.5">
                Album Title *
              </label>
              <input
                type="text"
                value={title}
                disabled={isSaving}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Chapter 5: Our Boracay Getaway"
                className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-rose-500/30 text-white focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm font-sans-clean"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-sans-clean font-semibold uppercase tracking-wider text-rose-200 mb-1.5">
                  Year
                </label>
                <input
                  type="text"
                  value={year}
                  disabled={isSaving}
                  onChange={(e) => setYear(e.target.value)}
                  placeholder="e.g. 2026"
                  className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-rose-500/30 text-white focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm font-sans-clean"
                />
              </div>

              <div>
                <label className="block text-xs font-sans-clean font-semibold uppercase tracking-wider text-rose-200 mb-1.5">
                  Description
                </label>
                <input
                  type="text"
                  value={description}
                  disabled={isSaving}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. 3 unforgettable sunset days"
                  className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-rose-500/30 text-white focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm font-sans-clean"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-sans-clean font-semibold uppercase tracking-wider text-rose-200 mb-2">
                Cover Photo (Optional)
              </label>
              <div className="relative group rounded-2xl border-2 border-dashed border-rose-500/40 hover:border-rose-400 bg-stone-950/60 p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-colors min-h-[140px]">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverChange}
                  disabled={isSaving || isProcessingCover}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                />

                {isProcessingCover ? (
                  <div className="flex flex-col items-center gap-2 py-4">
                    <Loader2 className="w-6 h-6 text-rose-400 animate-spin" />
                    <span className="text-xs text-stone-300">Processing cover image...</span>
                  </div>
                ) : coverPreview ? (
                  <div className="relative w-full h-32 rounded-xl overflow-hidden shadow-md">
                    <img src={coverPreview} alt="Cover Preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-stone-950/40 flex items-center justify-center text-white text-xs font-medium">
                      Tap to change cover
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-1.5 py-3">
                    <div className="p-2.5 rounded-full bg-rose-950/80 text-rose-400">
                      <ImageIcon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold text-rose-200">Tap to upload album cover photo</span>
                    <span className="text-[11px] text-stone-400">Stored in your Google Drive</span>
                  </div>
                )}
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs text-rose-300 bg-rose-950/60 p-2.5 rounded-lg border border-rose-500/30">
                {errorMsg}
              </p>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSaving || isProcessingCover}
                className="w-full py-3.5 px-6 rounded-2xl bg-rose-gold-gradient text-stone-950 font-sans-clean font-bold text-base shadow-lg hover:shadow-rose-500/30 active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2 min-h-[44px] disabled:opacity-75"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Creating Album in Google Sheet...</span>
                  </>
                ) : (
                  <>
                    <FolderPlus className="w-5 h-5 stroke-[2.5]" />
                    <span>Create Album</span>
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
