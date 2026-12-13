import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQS = [
  {
    q: 'Do you travel across Gujarat and for destination weddings?',
    a: 'Yes. Based in Gujarat, our team covers Ahmedabad, Kutch, Vadodara, Surat, Rajkot, and destination weddings across India (including Udaipur, Goa, and Jaipur). Travel and accommodation logistics are discussed transparently in your custom quotation.',
  },
  {
    q: 'How are wedding photographs and films delivered to us?',
    a: 'Every couple receives a private, password-protected online client gallery organised by ceremony (Wedding, Haldi, Mehndi, Reception, Family, Couple Portraits) with expiring secure viewing and admin-controlled high-resolution downloads.',
  },
  {
    q: 'Why do you offer custom quotations instead of fixed prices?',
    a: 'Every Gujarati and Indian wedding varies in number of rituals, single-side vs. both-side coverage, drone requirements, and album formats. After a brief discovery call, we share a clear, itemized proposal tailored specifically to your schedule.',
  },
  {
    q: 'How far in advance should we block our wedding dates?',
    a: 'Peak Gujarati wedding auspicious dates fill up early. We recommend reaching out as soon as your Mandap Muhurat and venue dates are finalised so we can confirm availability and lock in your photography and cinematography crew.',
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="max-w-3xl mx-auto divide-y divide-white/10 border-y border-white/10">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className="w-full flex items-center justify-between gap-4 text-left"
            >
              <span
                className={`font-serif text-xl sm:text-2xl transition ${
                  isOpen ? 'text-[#D4B46A]' : 'text-[#F7F3E8] hover:text-[#D4B46A]'
                }`}
              >
                {item.q}
              </span>
              <span className="w-8 h-8 rounded-full border border-[#D4B46A]/40 flex items-center justify-center text-[#D4B46A] shrink-0">
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <p className="pt-3 pr-10 text-sm text-[#B6B0A5] leading-relaxed">{item.a}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
