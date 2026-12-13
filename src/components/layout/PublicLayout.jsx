import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppSticky from './WhatsAppSticky';
import AvailabilityModal from '../common/AvailabilityModal';

export function openAvailabilityModal() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('ras:open-availability'));
  }
}

export default function PublicLayout({ children }) {
  const { pathname } = useLocation();
  const [availabilityOpen, setAvailabilityOpen] = useState(false);

  useEffect(() => {
    const handler = () => setAvailabilityOpen(true);
    window.addEventListener('ras:open-availability', handler);
    return () => window.removeEventListener('ras:open-availability', handler);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0B] text-white">
      <Navbar onOpenAvailability={() => setAvailabilityOpen(true)} />
      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1"
      >
        {children}
      </motion.main>
      <Footer onOpenAvailability={() => setAvailabilityOpen(true)} />
      <WhatsAppSticky />
      <AvailabilityModal isOpen={availabilityOpen} onClose={() => setAvailabilityOpen(false)} />
    </div>
  );
}
