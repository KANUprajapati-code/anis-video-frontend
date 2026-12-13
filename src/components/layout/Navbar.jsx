import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Lock, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSiteData } from '../../context/SiteContext';
import { useTheme } from '../../context/ThemeContext';
import { resolveMediaUrl } from '../../utils/api';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Films', to: '/films' },
  { label: 'Albums', to: '/albums' },
  { label: 'Packages', to: '/packages' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar({ onOpenAvailability }) {
  const { settings } = useSiteData();
  const { isLight, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const brandName = settings?.brandName || 'Rajvadi Anish Sinh';
  const instagramUrl =
    settings?.social?.instagramUrl || 'https://www.instagram.com/rajvadi__anish_sinh__81/';

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B0B0B]/92 backdrop-blur-md border-b border-[#D4B46A]/20 py-3.5'
            : 'bg-gradient-to-b from-[#0B0B0B]/85 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group">
            {settings?.logoUrl ? (
              <img
                src={resolveMediaUrl(settings.logoUrl)}
                alt={brandName}
                className="h-9 w-auto object-contain"
              />
            ) : (
              <div className="w-9 h-9 border border-[#D4B46A]/60 flex items-center justify-center font-serif text-sm text-[#D4B46A] tracking-widest group-hover:bg-[#D4B46A] group-hover:text-[#0B0B0B] transition">
                RA
              </div>
            )}
            <div>
              <span className="block font-serif text-lg sm:text-xl tracking-wide text-[#F7F3E8]">
                {brandName}
              </span>
              <span className="block text-[9px] uppercase tracking-[0.28em] text-[#D4B46A]">
                Gujarat Wedding Cinema
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-xs uppercase tracking-[0.18em] transition ${
                    isActive ? 'text-[#D4B46A]' : 'text-[#F7F3E8]/85 hover:text-[#D4B46A]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 border border-white/15 text-[11px] uppercase tracking-wider text-[#B6B0A5] hover:text-[#D4B46A] hover:border-[#D4B46A]/60 transition"
            >
              {isLight ? <Moon className="w-3.5 h-3.5 text-[#D4B46A]" /> : <Sun className="w-3.5 h-3.5 text-[#D4B46A]" />}
              <span className="hidden md:inline">{isLight ? 'Dark' : 'Light'}</span>
            </button>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="hidden sm:inline-flex p-2 border border-white/15 text-[#B6B0A5] hover:text-[#D4B46A] hover:border-[#D4B46A]/60 transition"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => (onOpenAvailability ? onOpenAvailability() : null)}
              className="hidden sm:inline-flex px-4 py-2 bg-[#D4B46A] text-[#0B0B0B] text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-[#F7F3E8] transition"
            >
              Check Availability
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 border border-white/15 text-white hover:border-[#D4B46A] transition"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[#0B0B0B] flex flex-col justify-between p-6"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-serif text-2xl text-[#D4B46A]">{brandName}</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 border border-white/15 text-white"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-4 my-auto">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `font-serif text-3xl tracking-wide transition ${
                      isActive ? 'text-[#D4B46A]' : 'text-[#F7F3E8] hover:text-[#D4B46A]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="border-t border-white/10 pt-5 flex items-center justify-between">
              <Link
                to="/contact"
                className="px-5 py-3 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold"
              >
                Book Your Wedding
              </Link>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
                  className="p-2.5 border border-white/15 text-[#D4B46A]"
                >
                  {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                </button>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 border border-white/15 text-[#D4B46A]"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <Link
                  to="/admin"
                  className="p-2.5 border border-white/15 text-[#B6B0A5]"
                  aria-label="Admin Portal"
                >
                  <Lock className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
