import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import EnquiryForm from './EnquiryForm';

export default function AvailabilityModal({ isOpen, onClose, defaultServices = [], defaultMessage = '' }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0B0B0B] rajvadi-border p-5 sm:p-8 my-auto"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4 mb-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#D4B46A]">
                  Date Availability &amp; Custom Quote
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#F7F3E8] mt-1">
                  Check Availability for Your Wedding
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close availability modal"
                className="p-2 border border-white/15 text-[#B6B0A5] hover:text-white hover:border-[#D4B46A] transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <EnquiryForm
              defaultServices={defaultServices}
              defaultMessage={defaultMessage}
              source="contact_form"
            />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
