import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Calendar } from 'lucide-react';
import { useSiteData } from '../../context/SiteContext';
import { trackConversion } from '../../utils/analytics';

export default function WhatsAppSticky() {
  const { settings } = useSiteData();
  const waRaw = (settings?.contact?.whatsappNumber || '').replace(/[^0-9]/g, '');
  const waHref = waRaw
    ? `https://wa.me/${waRaw}?text=${encodeURIComponent(
        'Namaste Rajvadi Anish Sinh! I would like to enquire about wedding photography and films.'
      )}`
    : null;

  return (
    <>
      {/* Desktop floating WhatsApp CTA */}
      {waHref ? (
        <a
          href={waHref}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackConversion('WhatsAppEnquiryClick', { source: 'floating_desktop' })}
          className="hidden md:inline-flex fixed bottom-6 right-6 z-30 items-center gap-2.5 px-5 py-3 bg-[#171717]/95 backdrop-blur border border-[#D4B46A]/60 text-[#F7F3E8] text-xs uppercase tracking-[0.18em] shadow-2xl hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
        >
          <MessageCircle className="w-4 h-4 text-[#D4B46A] group-hover:text-[#0B0B0B]" />
          WhatsApp Enquiry
        </a>
      ) : null}

      {/* Mobile sticky dual CTA bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#0B0B0B]/95 backdrop-blur border-t border-[#D4B46A]/30 grid grid-cols-2">
        <Link
          to="/contact"
          className="flex items-center justify-center gap-2 py-3.5 text-[11px] uppercase tracking-[0.18em] text-[#F7F3E8] border-r border-white/10"
        >
          <Calendar className="w-4 h-4 text-[#D4B46A]" /> Book Date
        </Link>
        {waHref ? (
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackConversion('WhatsAppEnquiryClick', { source: 'sticky_mobile' })}
            className="flex items-center justify-center gap-2 py-3.5 text-[11px] uppercase tracking-[0.18em] bg-[#D4B46A] text-[#0B0B0B] font-semibold"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp
          </a>
        ) : (
          <Link
            to="/packages"
            className="flex items-center justify-center gap-2 py-3.5 text-[11px] uppercase tracking-[0.18em] bg-[#D4B46A] text-[#0B0B0B] font-semibold"
          >
            Custom Quote
          </Link>
        )}
      </div>
    </>
  );
}
