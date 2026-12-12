import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Lightbox({
  items = [],
  activeIndex = -1,
  onClose,
  onNavigate,
  canDownload = false,
}) {
  const isOpen = activeIndex >= 0 && activeIndex < items.length;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + items.length) % items.length);
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && activeItem ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
          onClick={onClose}
        >
          <div className="flex items-center justify-between text-white" onClick={(e) => e.stopPropagation()}>
            <div>
              <p className="font-serif text-lg sm:text-xl text-[#F7F3E8]">
                {activeItem.title || activeItem.caption || activeItem.originalFilename || 'Wedding Photograph'}
              </p>
              {activeItem.category ? (
                <p className="text-xs uppercase tracking-[0.2em] text-[#D4B46A]">{activeItem.category}</p>
              ) : null}
            </div>
            <div className="flex items-center gap-3">
              {canDownload && activeItem.downloadUrl ? (
                <a
                  href={activeItem.downloadUrl}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-widest border border-[#D4B46A]/60 text-[#D4B46A] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
                >
                  <Download className="w-4 h-4" /> Download
                </a>
              ) : null}
              <button
                type="button"
                onClick={onClose}
                className="p-2 border border-white/15 text-[#B6B0A5] hover:text-white hover:border-[#D4B46A] transition"
                aria-label="Close full-screen viewer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {items.length > 1 ? (
              <button
                type="button"
                onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
                className="absolute left-2 sm:left-4 z-10 p-3 bg-[#0B0B0B]/80 border border-white/15 text-white hover:border-[#D4B46A] transition"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            ) : null}

            <img
              src={activeItem.src}
              alt={activeItem.alt || activeItem.title || 'Wedding photograph'}
              className="max-h-full max-w-full object-contain select-none shadow-2xl"
            />

            {items.length > 1 ? (
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                className="absolute right-2 sm:right-4 z-10 p-3 bg-[#0B0B0B]/80 border border-white/15 text-white hover:border-[#D4B46A] transition"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : null}
          </div>

          <div className="text-center text-xs tracking-widest uppercase text-[#B6B0A5]">
            {activeIndex + 1} / {items.length}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
