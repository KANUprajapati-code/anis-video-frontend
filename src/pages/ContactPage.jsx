import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import SeoHead from '../components/seo/SeoHead';
import SectionHeading from '../components/common/SectionHeading';
import EnquiryForm from '../components/common/EnquiryForm';
import { useSiteData } from '../context/SiteContext';
import { trackConversion } from '../utils/analytics';

export default function ContactPage() {
  const { settings } = useSiteData();
  const [searchParams] = useSearchParams();
  const prefilledService = searchParams.get('service');

  const contact = settings?.contact || {};
  const social = settings?.social || {};
  const waRaw = (contact.whatsappNumber || '').replace(/[^0-9]/g, '');
  const waHref = waRaw
    ? `https://wa.me/${waRaw}?text=${encodeURIComponent(
        'Namaste Rajvadi Anish Sinh! I would like to enquire about wedding photography availability.'
      )}`
    : null;

  return (
    <>
      <SeoHead
        title="Contact & Book Your Wedding | Rajvadi Anish Sinh Gujarat"
        description="Book Rajvadi Anish Sinh for traditional Gujarati weddings, candid photography, pre-wedding shoots, and cinematic wedding films across Gujarat & India."
        canonicalPath="/contact"
      />

      <div className="pt-28 pb-24 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Booking & Consultation"
            title="Begin Your Wedding Story With Us"
            subtitle="Share your celebration dates, venues, and required services. Receive instant booking confirmation and send your summary directly to WhatsApp."
          />

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-[#171717] rajvadi-border p-7 space-y-5">
                <h2 className="font-serif text-2xl text-[#F7F3E8]">Direct Studio Connect</h2>
                <div className="space-y-4 text-sm text-[#B6B0A5]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#D4B46A] shrink-0 mt-1" />
                    <div>
                      <p className="text-white font-medium">Primary Region</p>
                      <p>{contact.studioAddress || 'Gujarat, India'} • Pan-India Travel</p>
                    </div>
                  </div>
                  {contact.phoneDisplay ? (
                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 text-[#D4B46A] shrink-0 mt-1" />
                      <div>
                        <p className="text-white font-medium">Phone</p>
                        <p>{contact.phoneDisplay}</p>
                      </div>
                    </div>
                  ) : null}
                  {contact.businessEmail ? (
                    <div className="flex items-start gap-3">
                      <Mail className="w-4 h-4 text-[#D4B46A] shrink-0 mt-1" />
                      <div>
                        <p className="text-white font-medium">Email</p>
                        <p>{contact.businessEmail}</p>
                      </div>
                    </div>
                  ) : null}
                  <div className="flex items-start gap-3">
                    <Instagram className="w-4 h-4 text-[#D4B46A] shrink-0 mt-1" />
                    <div>
                      <p className="text-white font-medium">Instagram</p>
                      <a
                        href={social.instagramUrl || 'https://www.instagram.com/rajvadi__anish_sinh__81/'}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#D4B46A] hover:underline"
                      >
                        {social.instagramHandle || '@rajvadi__anish_sinh__81'}
                      </a>
                    </div>
                  </div>
                </div>

                {waHref ? (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackConversion('WhatsAppEnquiryClick', { source: 'contact_page' })}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#F7F3E8] transition"
                  >
                    <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
                  </a>
                ) : null}
              </div>

              <div className="bg-[#171717] rajvadi-border p-7 space-y-3">
                <p className="text-xs uppercase tracking-[0.2em] text-[#D4B46A]">Our Booking Promise</p>
                <ul className="space-y-2 text-xs text-[#B6B0A5] leading-relaxed">
                  <li>• Custom quotation crafted around your exact rituals &amp; days</li>
                  <li>• No hidden charges or generic template pricing</li>
                  <li>• Dedicated Gujarat &amp; destination logistics planning</li>
                  <li>• Password-protected private gallery for every couple</li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-8">
              <EnquiryForm defaultServices={prefilledService ? [prefilledService] : []} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
