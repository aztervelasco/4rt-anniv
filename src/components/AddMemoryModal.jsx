import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, Heart, Sparkles, Plus, Image as ImageIcon } from 'lucide-react';

export default function AddMemoryModal({ isOpen, onClose, onSave }) {
  const currentYear = new Date().getFullYear().toString();

  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [year, setYear] = useState(currentYear);
  const [caption, setCaption] = useState('');
  const [hiddenNote, setHiddenNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // TODO: persist to backend/localStorage if needed

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoFile(file);
      setPhotoPreview(URL.createObjectURL(file));
      setErrorMsg('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!photoPreview) {
      setErrorMsg('Please select a photo for this memory.');
      return;
    }
    if (!hiddenNote.trim()) {
      setErrorMsg('Please write a short secret note on the back.');
      return;
    }

    const newMemory = {
      id: Date.now(),
      src: photoPreview,
      alt: caption.trim() || 'New Memory',
      caption: caption.trim() || 'Special Memory',
      year: year.trim() || currentYear,
      hiddenNote: hiddenNote.trim(),
      signature: 'Danica & Azter',
      aspectRatio: 'aspect-square'
    };

    onSave(newMemory);
    handleReset();
    onClose();
  };

  const handleReset = () => {
    setPhotoFile(null);
    setPhotoPreview('');
    setYear(currentYear);
    setCaption('');
    setHiddenNote('');
    setErrorMsg('');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Dimmed Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-stone-950/80 backdrop-blur-sm cursor-pointer"
        />

        {/* Modal Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-lg bg-stone-900 rounded-3xl p-6 sm:p-8 border border-rose-500/30 text-stone-100 shadow-2xl z-10 max-h-[90vh] overflow-y-auto my-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 p-2.5 rounded-full bg-stone-800 hover:bg-rose-600 text-stone-300 hover:text-white transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="text-left mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-950 border border-rose-500/30 text-rose-300 text-xs font-sans-clean font-semibold tracking-wider uppercase mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>New Memory Slot</span>
            </div>
            <h2 className="font-serif-romantic text-2xl sm:text-3xl font-bold text-white">
              Add a Memory Card
            </h2>
            <p className="font-sans-clean text-xs text-rose-200/70 mt-1">
              Add a new photo & secret note to your 4th Anniversary scrapbook.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            {/* Photo Upload Dropzone */}
            <div>
              <label className="block text-xs font-sans-clean font-semibold uppercase tracking-wider text-rose-200 mb-2">
                Memory Photo *
              </label>
              <div className="relative group rounded-2xl border-2 border-dashed border-rose-500/40 hover:border-rose-400 bg-stone-950/60 p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-colors min-h-[160px]">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                />

                {photoPreview ? (
                  <div className="relative w-full h-36 rounded-xl overflow-hidden">
                    <img
                      src={photoPreview}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-stone-950/40 flex items-center justify-center text-white text-xs font-medium">
                      Tap to change photo
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2 py-4">
                    <div className="p-3 rounded-full bg-rose-950/80 text-rose-400">
                      <Upload className="w-6 h-6" />
                    </div>
                    <span className="font-sans-clean text-sm font-semibold text-rose-200">
                      Tap to upload a photo
                    </span>
                    <span className="font-sans-clean text-xs text-stone-400">
                      PNG, JPG, WEBP up to 10MB
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Grid row: Year & Caption */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-sans-clean font-semibold uppercase tracking-wider text-rose-200 mb-1.5">
                  Year
                </label>
                <input
                  type="text"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  placeholder="e.g. 2026"
                  className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-rose-500/30 text-white focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm font-sans-clean"
                />
              </div>

              <div>
                <label className="block text-xs font-sans-clean font-semibold uppercase tracking-wider text-rose-200 mb-1.5">
                  Caption
                </label>
                <input
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="e.g. Special Coffee Date"
                  className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-rose-500/30 text-white focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm font-sans-clean"
                />
              </div>
            </div>

            {/* Hidden Note Textarea */}
            <div>
              <label className="block text-xs font-sans-clean font-semibold uppercase tracking-wider text-rose-200 mb-1.5">
                Secret Note (Back of Card) *
              </label>
              <textarea
                rows={3}
                value={hiddenNote}
                onChange={(e) => setHiddenNote(e.target.value)}
                placeholder="Write a sweet secret memory message for Danica..."
                className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-rose-500/30 text-white focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm font-sans-clean resize-none"
              />
            </div>

            {/* Soft Inline Validation Error Message */}
            {errorMsg && (
              <p className="text-xs text-rose-300 font-sans-clean bg-rose-950/60 p-2.5 rounded-lg border border-rose-500/30 flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
                <span>{errorMsg}</span>
              </p>
            )}

            {/* Submit Button */}
            <div className="pt-3">
              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-2xl bg-rose-gold-gradient text-stone-950 font-sans-clean font-bold text-base shadow-lg hover:shadow-rose-500/30 active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2 min-h-[44px]"
              >
                <Plus className="w-5 h-5 stroke-[2.5]" />
                <span>Save to Scrapbook</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
