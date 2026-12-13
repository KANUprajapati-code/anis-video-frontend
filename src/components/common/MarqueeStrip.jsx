import React from 'react';
import { motion } from 'framer-motion';

const ITEMS = [
  'મંડપ મુહૂર્ત',
  'HAST MILAP',
  'પીઠી અને મહેંદી',
  'CANDID CINEMA',
  'GARBA NIGHT',
  'SAAT PHERA',
  'KUTCH & AHMEDABAD',
  'DESTINATION WEDDINGS',
  'HEIRLOOM ALBUMS',
];

export default function MarqueeStrip() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div className="relative overflow-hidden border-y border-[#D4B46A]/20 bg-[#171717]/60 py-4 select-none">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
        className="flex items-center gap-10 whitespace-nowrap w-max"
      >
        {repeated.map((text, idx) => (
          <div key={idx} className="flex items-center gap-10">
            <span className="font-serif text-lg sm:text-xl tracking-[0.18em] text-[#D4B46A]/90">
              {text}
            </span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[#D4B46A]/50" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
