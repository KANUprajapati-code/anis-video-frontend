import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppSticky from './WhatsAppSticky';

export default function PublicLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0B] text-white">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppSticky />
    </div>
  );
}
