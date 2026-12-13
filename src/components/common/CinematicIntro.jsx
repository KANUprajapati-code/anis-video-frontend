import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CinematicIntro() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('ras_intro_seen');
  });

  useEffect(() => {
    if (!visible) return undefined;
    const timer = setTimeout(() => {
      sessionStorage.setItem('ras_intro_seen', '1');
      setVisible(false);
    }, 1050);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 bg-[#0B0B0B] flex flex-col items-center justify-center pointer-events-none select-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="text-center px-6"
          >
            <div className="w-16 h-16 mx-auto mb-4 border border-[#D4B46A]/60 rajvadi-arch flex items-center justify-center">
              <span className="font-serif text-2xl text-[#D4B46A] tracking-widest">RA</span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#D4B46A]">
              રાજવાડી અનીશ સિંહ
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#F7F3E8] tracking-wide">
              Rajvadi Anish Sinh
            </h2>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
