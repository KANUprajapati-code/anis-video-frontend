import React from 'react';
import { Camera } from 'lucide-react';

/**
 * Editorial Rajwadi placeholder frame used ONLY when actual client-approved photography
 * has not yet been uploaded via the Admin Dashboard.
 */
export default function EditorialPlaceholder({
  label = 'Client-Approved Frame',
  sublabel = 'Upload via Admin Dashboard',
  aspect = 'aspect-[4/5]',
  className = '',
}) {
  return (
    <div
      className={`relative overflow-hidden bg-[#171717] rajvadi-border flex flex-col items-center justify-center p-6 text-center ${aspect} ${className}`}
    >
      <div className="pointer-events-none absolute inset-3 border border-[#D4B46A]/15 rajvadi-arch" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,180,106,0.08),transparent_70%)]" />
      <Camera className="w-6 h-6 text-[#D4B46A]/70 mb-3" strokeWidth={1.25} />
      <p className="font-serif text-lg tracking-wide text-[#F7F3E8]">{label}</p>
      <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#B6B0A5]/80">{sublabel}</p>
    </div>
  );
}
