import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, Phone, Lock, ArrowUp } from 'lucide-react';
import { useSiteData } from '../../context/SiteContext';

export default function Footer({ onOpenAvailability }) {
  const { settings } = useSiteData();
  const brandName = settings?.brandName || 'Rajvadi Anish Sinh';
  const contact = settings?.contact || {};
  const social = settings?.social || {};

  return (
    <footer className="bg-[#0B0B0B] border-t border-[#D4B46A]/20 pt-16 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#D4B46A] mb-2">
              રાજવાડી અનીશ સિંહ
            </p>
            <h3 className="font-serif text-2xl text-[#F7F3E8] mb-3">{brandName}</h3>
            <p className="text-sm text-[#B6B0A5] leading-relaxed">
              Luxury Gujarati wedding photography, editorial couple portraits, and cinematic wedding
              films crafted across Gujarat and Pan-India destinations.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={social.instagramUrl || 'https://www.instagram.com/rajvadi__anish_sinh__81/'}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#D4B46A]/40 text-xs text-[#D4B46A] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
              >
                <Instagram className="w-3.5 h-3.5" />
                {social.instagramHandle || '@rajvadi__anish_sinh__81'}
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.22em] text-[#D4B46A] mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-sm text-[#B6B0A5]">
              <li><Link to="/about" className="hover:text-white transition">About the Studio</Link></li>
              <li><Link to="/services" className="hover:text-white transition">Wedding Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-white transition">Photography Portfolio</Link></li>
              <li><Link to="/films" className="hover:text-white transition">Cinematic Wedding Films</Link></li>
              <li><Link to="/albums" className="hover:text-white transition">Albums &amp; Prints</Link></li>
              <li><Link to="/packages" className="hover:text-white transition">Packages &amp; Quote Builder</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Book Your Wedding</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.22em] text-[#D4B46A] mb-4">Gujarat &amp; Specialties</h4>
            <ul className="space-y-2.5 text-sm text-[#B6B0A5]">
              <li>
                <Link to="/wedding-photographer-gujarat" className="hover:text-white transition">
                  Wedding Photographer in Gujarat
                </Link>
              </li>
              <li>
                <Link to="/wedding-photographer-ahmedabad" className="hover:text-white transition">
                  Wedding Photographer in Ahmedabad
                </Link>
              </li>
              <li>
                <Link to="/gujarati-wedding-photography" className="hover:text-white transition">
                  Gujarati Wedding Photography
                </Link>
              </li>
              <li>
                <Link to="/destination-wedding-kutch" className="hover:text-white transition">
                  Destination &amp; Kutch Weddings
                </Link>
              </li>
              <li>
                <Link to="/services/pre-wedding-photography" className="hover:text-white transition">
                  Pre-Wedding Shoots in Gujarat
                </Link>
              </li>
              <li>
                <Link to="/services/drone-wedding-coverage" className="hover:text-white transition">
                  Drone Wedding Coverage
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.22em] text-[#D4B46A] mb-4">Studio &amp; Access</h4>
            <ul className="space-y-3 text-sm text-[#B6B0A5]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4B46A] shrink-0 mt-0.5" />
                <span>{contact.studioAddress || 'Gujarat, India'} (Pan-India Travel)</span>
              </li>
              {contact.phoneDisplay ? (
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#D4B46A] shrink-0" />
                  <span>{contact.phoneDisplay}</span>
                </li>
              ) : null}
              {contact.businessEmail ? (
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#D4B46A] shrink-0" />
                  <a href={`mailto:${contact.businessEmail}`} className="hover:text-white transition">
                    {contact.businessEmail}
                  </a>
                </li>
              ) : null}
              {onOpenAvailability ? (
                <li className="pt-1">
                  <button
                    type="button"
                    onClick={onOpenAvailability}
                    className="px-4 py-2 bg-[#D4B46A] text-[#0B0B0B] text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-[#F7F3E8] transition"
                  >
                    Check Availability
                  </button>
                </li>
              ) : null}
              <li className="pt-2">
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#B6B0A5]/80 hover:text-[#D4B46A] transition"
                >
                  <Lock className="w-3.5 h-3.5" /> Studio Admin Login
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B6B0A5]/75">
          <p>© {new Date().getFullYear()} {brandName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <p>Crafted for Indian &amp; Gujarati Wedding Heritage.</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 text-[#D4B46A] hover:text-white uppercase tracking-widest text-[11px]"
            >
              Back to Top <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
