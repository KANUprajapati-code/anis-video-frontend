import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Play,
  Instagram,
  MessageCircle,
  Sparkles,
  BookOpen,
  Star,
  MapPin,
  Check,
  X as XIcon,
  PhoneCall,
  Calendar,
  FileText,
  ShieldCheck,
  Film,
} from 'lucide-react';
import SeoHead from '../components/seo/SeoHead';
import ThreeHeroCanvas from '../components/three/ThreeHeroCanvas';
import ThreeAlbumViewer from '../components/three/ThreeAlbumViewer';
import SectionHeading from '../components/common/SectionHeading';
import EditorialPlaceholder from '../components/common/EditorialPlaceholder';
import Lightbox from '../components/common/Lightbox';
import ReelsShowcase from '../components/common/ReelsShowcase';
import MarqueeStrip from '../components/common/MarqueeStrip';
import OfferingsCoverflow from '../components/common/OfferingsCoverflow';
import FaqAccordion from '../components/common/FaqAccordion';
import { openAvailabilityModal } from '../components/layout/PublicLayout';
import { useSiteData } from '../context/SiteContext';
import { useTheme } from '../context/ThemeContext';
import { resolveMediaUrl } from '../utils/api';
import { trackConversion } from '../utils/analytics';

const COMPARISON_REGULAR = [
  'Generic cookie-cutter pricing sheets sent without understanding your rituals',
  'Missed Gujarati ceremony cues around Mandap Muhurat, Hast Milap & Vidai',
  'Unorganised cloud folders instead of a private curated wedding gallery',
  'Separate uncoordinated photo and video freelancers on the wedding day',
  'Delayed album curation with crowded, template-heavy layouts',
];

const COMPARISON_RAJVADI = [
  'Personal discovery call to map every Gujarati ritual, venue & family timing',
  'Deep cultural sensitivity for Pithi, Mandap, Garba, Kanyadaan & Reception',
  'Password-protected Private Client Gallery organised by event with download controls',
  'Coordinated Rajvadi photography, stabilised cinema & aerial drone unit',
  'Bespoke editorial albums in leather, acrylic, linen & companion parent editions',
];

const GUJARAT_LOCATIONS = [
  {
    city: 'Ahmedabad',
    caption: 'Heritage pols, stepwells & grand club weddings',
    image: '/uploads/public/demo/gujarati-kanyadaan.jpg',
    to: '/wedding-photographer-ahmedabad',
  },
  {
    city: 'Kutch & Rann',
    caption: 'Golden dusk portraits & expansive White Rann shoots',
    image: '/uploads/public/demo/couple-portrait.jpg',
    to: '/destination-wedding-kutch',
  },
  {
    city: 'Vadodara',
    caption: 'Palatial royal mandaps & heritage courtyard ceremonies',
    image: '/uploads/public/demo/indian-bride-groom.jpg',
    to: '/wedding-photographer-gujarat',
  },
  {
    city: 'Surat & Saurashtra',
    caption: 'Vibrant Pithi mornings, Garba nights & grand Baraats',
    image: '/uploads/public/demo/haldi-ceremony.jpg',
    to: '/gujarati-wedding-photography',
  },
  {
    city: 'Udaipur & Beyond',
    caption: 'Travel-ready multi-day destination weddings Pan-India',
    image: '/uploads/public/demo/gujarati-garba.jpg',
    to: '/services/destination-wedding-photography',
  },
];

const QUOTE_STEPS = [
  {
    step: 'STEP 01',
    num: '01',
    title: 'Share Your Dates & Rituals',
    desc: 'Tell us your celebration dates, venues across Gujarat or India, and key functions.',
    icon: Calendar,
  },
  {
    step: 'STEP 02',
    num: '02',
    title: 'Brief Discovery Call',
    desc: 'We discuss single-side vs. both-side coverage, crew size, drone & film preferences.',
    icon: PhoneCall,
  },
  {
    step: 'STEP 03',
    num: '03',
    title: 'Tailored Coverage Plan',
    desc: 'Receive a custom itemized proposal built specifically around your wedding timeline.',
    icon: FileText,
  },
  {
    step: 'STEP 04',
    num: '04',
    title: 'What You Sign Is Final',
    desc: 'Clear deliverables, private client gallery access, and zero hidden surprises.',
    icon: ShieldCheck,
    highlighted: true,
  },
];

export default function HomePage() {
  const {
    settings,
    services,
    featuredPortfolio,
    featuredStories,
    featuredVideos,
    featuredAlbums,
    testimonials,
  } = useSiteData();
  const { isLight } = useTheme();

  const [lightboxIdx, setLightboxIdx] = useState(-1);
  const [albumPreset, setAlbumPreset] = useState('leather');
  const [albumOpen, setAlbumOpen] = useState(false);

  const hero = settings?.hero || {};
  const about = settings?.about || {};
  const social = settings?.social || {};
  const contact = settings?.contact || {};

  const waRaw = (contact.whatsappNumber || '').replace(/[^0-9]/g, '');
  const waHref = waRaw
    ? `https://wa.me/${waRaw}?text=${encodeURIComponent(
        'Namaste Rajvadi Anish Sinh! We would like to discuss wedding photography & cinematography dates.'
      )}`
    : null;

  const lightboxItems = featuredPortfolio
    .filter((item) => item.imageUrl)
    .map((item) => ({
      src: resolveMediaUrl(item.imageUrl),
      title: item.title,
      category: item.category,
      alt: item.altText || item.title,
    }));

  return (
    <>
      <SeoHead canonicalPath="/" />

      {/* 0. Clean Full-Bleed Cinema + Three.js Hero */}
      <section className="relative h-[88vh] min-h-[580px] max-h-[860px] flex items-center justify-center overflow-hidden bg-[#0B0B0B] pt-16">
        {hero.backgroundVideoUrl ? (
          <video
            src={resolveMediaUrl(hero.backgroundVideoUrl)}
            poster={hero.backgroundImageUrl ? resolveMediaUrl(hero.backgroundImageUrl) : undefined}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover opacity-55 scale-[1.02]"
          />
        ) : hero.backgroundImageUrl ? (
          <img
            src={resolveMediaUrl(hero.backgroundImageUrl)}
            alt={settings?.brandName || 'Rajvadi Anish Sinh Wedding'}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
        ) : null}

        <div
          className={`absolute inset-0 bg-gradient-to-b ${
            isLight
              ? 'from-[#FAF6EE]/80 via-[#FAF6EE]/40 to-[#FAF6EE]'
              : 'from-[#0B0B0B]/70 via-[#0B0B0B]/40 to-[#0B0B0B]'
          }`}
        />
        <ThreeHeroCanvas className="absolute inset-0 w-full h-full" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#D4B46A]/45 bg-[#171717]/65 backdrop-blur-md mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4B46A]" />
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#D4B46A]">
              {hero.culturalEyebrow || 'Gujarat • Rajwadi Heritage • Destination Weddings'}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-[#F7F3E8] leading-[1.08] tracking-tight"
          >
            {hero.headline ? (
              hero.headline.includes('Yours.') ? (
                <>
                  {hero.headline.replace('Yours.', '')}
                  <span className="italic text-[#D4B46A]">Yours.</span>
                </>
              ) : (
                hero.headline
              )
            ) : (
              <>
                Every Wedding Has a Story. We Capture <span className="italic text-[#D4B46A]">Yours.</span>
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2 }}
            className="mt-5 text-sm sm:text-lg text-[#F7F3E8]/85 max-w-2xl mx-auto font-light leading-relaxed"
          >
            {hero.subheading ||
              'Wedding Photography & Cinematic Films Crafted to Preserve Your Most Beautiful Memories.'}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3 }}
            className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={openAvailabilityModal}
              className="w-full sm:w-auto px-8 py-4 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#F7F3E8] transition duration-300 shadow-[0_12px_30px_-10px_rgba(212,180,106,0.55)]"
            >
              Check Availability for Your Date
            </button>
            <Link
              to="/portfolio"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 border border-[#F7F3E8]/40 bg-[#0B0B0B]/55 backdrop-blur-sm text-[#F7F3E8] text-xs uppercase tracking-[0.22em] hover:border-[#D4B46A] hover:text-[#D4B46A] transition duration-300"
            >
              Explore Our Work <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="mt-7 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur border border-white/10 text-[11px] tracking-widest uppercase text-[#F7F3E8]/85"
          >
            <span>ગુજરાતી લગ્ન પરંપરા</span>
            <span className="text-[#D4B46A]">•</span>
            <span>Gujarat &amp; Pan-India</span>
          </motion.div>
        </div>

        {/* Bottom-left circular social links */}
        <div className="hidden sm:flex items-center gap-3 absolute bottom-7 left-8 z-10">
          <a
            href={social.instagramUrl || 'https://www.instagram.com/rajvadi__anish_sinh__81/'}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="w-10 h-10 rounded-full border border-white/25 bg-black/35 backdrop-blur flex items-center justify-center text-[#F7F3E8] hover:border-[#D4B46A] hover:text-[#D4B46A] transition"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <Link
            to="/films"
            aria-label="Wedding Films"
            className="w-10 h-10 rounded-full border border-white/25 bg-black/35 backdrop-blur flex items-center justify-center text-[#F7F3E8] hover:border-[#D4B46A] hover:text-[#D4B46A] transition"
          >
            <Film className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <MarqueeStrip />

      {/* 1. Quiet Editorial Welcome Intro */}
      <section className="py-16 sm:py-24 bg-[#0B0B0B] border-b border-white/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#D4B46A] font-semibold mb-3">
            રાજવાડી અનીશ સિંહ • Studio Philosophy
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#F7F3E8] font-light">
            Welcome to {settings?.brandName || 'Rajvadi Anish Sinh'}
          </h2>
          <p className="mt-5 text-sm sm:text-base text-[#B6B0A5] font-light leading-relaxed">
            {about.brandStory ||
              'Rooted in Gujarati wedding traditions and royal heritage storytelling, we capture Pithi mornings, sacred Mandap rituals, Garba energy, and heartfelt Vidai moments across Gujarat and Pan-India destinations.'}
          </p>
        </div>
      </section>

      {/* 2. Real Weddings & Portfolio 4-Column Editorial Grid */}
      <section className="py-20 sm:py-28 bg-[#171717]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Portfolios"
            title="Real Weddings & Frames"
            subtitle="Every couple gets their own story — crafted with respect for family rituals and timeless light."
          />

          {featuredPortfolio.length > 0 ? (
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredPortfolio.slice(0, 8).map((item, idx) => {
                const lbIndex = lightboxItems.findIndex((x) => x.src === resolveMediaUrl(item.imageUrl));
                return (
                  <motion.div
                    key={item._id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.55, delay: (idx % 4) * 0.06 }}
                    onClick={() => lbIndex >= 0 && setLightboxIdx(lbIndex)}
                    className="group rounded-xl overflow-hidden bg-[#171717] rajvadi-border cursor-pointer flex flex-col justify-between hover:-translate-y-1 transition duration-300"
                  >
                    <div className="relative h-64 sm:h-72 overflow-hidden bg-[#0B0B0B]">
                      {item.imageUrl ? (
                        <img
                          src={resolveMediaUrl(item.imageUrl)}
                          alt={item.altText || item.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                        />
                      ) : (
                        <EditorialPlaceholder label={item.title} sublabel={item.category} />
                      )}
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md text-[10px] text-white">
                        <MapPin className="w-3 h-3 text-[#D4B46A]" />
                        {(item.location || 'Gujarat').split(',')[0]}
                      </span>
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#D4B46A] text-[#0B0B0B] text-[9px] uppercase tracking-widest font-semibold">
                        {item.category}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-serif text-xl text-[#F7F3E8] group-hover:text-[#D4B46A] transition">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs text-[#B6B0A5] line-clamp-2">
                          {item.description || `${item.category} celebration captured in ${item.location || 'Gujarat'}.`}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] uppercase tracking-[0.2em]">
                        <span className="text-[#D4B46A]">Client Approved</span>
                        <span className="text-[#F7F3E8] group-hover:text-[#D4B46A] transition">
                          View Frame →
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {['Mandap', 'Pre-Wedding', 'Haldi', 'Reception'].map((slot) => (
                <EditorialPlaceholder key={slot} label={slot} sublabel="Upload in Admin Dashboard" />
              ))}
            </div>
          )}

          {/* Featured Stories Row */}
          {featuredStories.length > 0 ? (
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredStories.slice(0, 2).map((story) => (
                <Link
                  key={story._id}
                  to={`/stories/${story.slug}`}
                  className="group rounded-xl overflow-hidden bg-[#171717] rajvadi-border grid grid-cols-1 sm:grid-cols-12 hover:border-[#D4B46A]/60 transition"
                >
                  <div className="sm:col-span-5 h-56 sm:h-auto overflow-hidden bg-[#0B0B0B]">
                    {story.coverImage?.url ? (
                      <img
                        src={resolveMediaUrl(story.coverImage.url)}
                        alt={story.coupleNames}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                      />
                    ) : (
                      <EditorialPlaceholder label={story.coupleNames} sublabel={story.weddingLocation} />
                    )}
                  </div>
                  <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.24em] text-[#D4B46A]">
                        Complete Wedding Story • {story.weddingLocation}
                      </span>
                      <h3 className="font-serif text-2xl text-[#F7F3E8] mt-1 group-hover:text-[#D4B46A] transition">
                        {story.coupleNames}
                      </h3>
                      {story.summary ? (
                        <p className="mt-2 text-xs text-[#B6B0A5] line-clamp-2">{story.summary}</p>
                      ) : null}
                    </div>
                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] uppercase tracking-widest">
                      <span className="text-[#D4B46A]">
                        {(story.galleryImages || []).length} Photos • Film &amp; Album
                      </span>
                      <span className="text-[#F7F3E8]">View Story →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : null}

          <div className="mt-12 text-center">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 border border-[#D4B46A] text-xs uppercase tracking-[0.22em] text-[#F7F3E8] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
            >
              Explore Full Portfolio <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. The Difference — 2-Column Editorial Comparison */}
      <section className="py-20 sm:py-28 bg-[#0B0B0B] border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Difference"
            title="What Separates Us From a Regular Studio"
            subtitle="Thoughtful planning, Gujarati cultural fluency, and private delivery built around your family."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column: Regular */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 px-2 pb-2">
                <span className="w-2 h-2 rounded-full bg-[#B6B0A5]/50" />
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#B6B0A5]">
                  Regular Studios
                </span>
              </div>
              {COMPARISON_REGULAR.map((point) => (
                <div
                  key={point}
                  className="rounded-xl bg-[#171717]/45 border border-white/10 p-5 flex items-start gap-4"
                >
                  <span className="w-7 h-7 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-[#B6B0A5] shrink-0 mt-0.5">
                    <XIcon className="w-3.5 h-3.5" />
                  </span>
                  <p className="text-sm text-[#B6B0A5] leading-relaxed">{point}</p>
                </div>
              ))}
            </div>

            {/* Right Column: Rajvadi Anish Sinh */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 px-2 pb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#D4B46A]" />
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#D4B46A] font-semibold">
                  Rajvadi Anish Sinh Studio
                </span>
              </div>
              {COMPARISON_RAJVADI.map((point) => (
                <div
                  key={point}
                  className="rounded-xl bg-[#171717] rajvadi-border p-5 flex items-start gap-4"
                >
                  <span className="w-7 h-7 rounded-full bg-[#D4B46A] text-[#0B0B0B] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </span>
                  <p className="text-sm text-[#F7F3E8] leading-relaxed">{point}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={openAvailabilityModal}
              className="px-8 py-4 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#F7F3E8] transition"
            >
              Check Availability for Your Date
            </button>
          </div>
        </div>
      </section>

      {/* 4. Our Offerings — Dark Coverflow Carousel */}
      <section className="relative py-20 sm:py-28 bg-[#12110E] text-white overflow-hidden border-t border-[#D4B46A]/20">
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[360px] rounded-full bg-[#D4B46A]/10 blur-[130px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#D4B46A] mb-2">Confirmed Services</p>
          <h2 className="font-serif text-3xl sm:text-5xl uppercase tracking-[0.15em] text-[#F7F3E8]">
            Our Offerings
          </h2>
          <div className="mt-5 flex items-center justify-center gap-3 max-w-xs mx-auto">
            <span className="flex-1 h-[1px] bg-[#D4B46A]/45" />
            <span className="w-2 h-2 rotate-45 border border-[#D4B46A]" />
            <span className="flex-1 h-[1px] bg-[#D4B46A]/45" />
          </div>

          <OfferingsCoverflow services={services} />

          <div className="mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#D4B46A] hover:text-white transition"
            >
              View All {services.length} Confirmed Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Locations Strip — Across Gujarat & Beyond */}
      <section className="py-20 sm:py-24 bg-[#0B0B0B] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Locations"
            title="Weddings & Pre-Weddings Across Gujarat"
            subtitle="Where you shoot changes the story you tell — from heritage stepwells to the White Rann of Kutch."
          />

          <div className="mt-12 flex md:grid md:grid-cols-5 gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
            {GUJARAT_LOCATIONS.map((loc) => (
              <Link
                key={loc.city}
                to={loc.to}
                className="snap-start shrink-0 w-56 md:w-auto group relative h-80 rounded-xl overflow-hidden rajvadi-border block"
              >
                <img
                  src={resolveMediaUrl(loc.image)}
                  alt={loc.city}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-serif text-2xl text-white">{loc.city}</h3>
                  <p className="text-[11px] text-[#F7F3E8]/80 mt-1 line-clamp-2">{loc.caption}</p>
                  <span className="mt-2.5 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-[#D4B46A]">
                    See Work <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Films + Interactive 3D Album Showcase + About Studio */}
      <section className="py-20 sm:py-28 bg-[#171717]/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {/* Films */}
          <div>
            <SectionHeading
              eyebrow="Motion Cinema"
              title="Featured Wedding Films"
              subtitle="Natural vows, folk melodies, and stabilised cinema crafted to make you relive every emotion."
            />
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredVideos.slice(0, 3).map((film) => (
                <Link
                  key={film._id}
                  to={`/films/${film.slug}`}
                  className="group rounded-xl bg-[#171717] rajvadi-border overflow-hidden block hover:-translate-y-1 transition duration-300"
                >
                  <div className="relative aspect-video bg-[#0B0B0B] overflow-hidden">
                    {film.thumbnailUrl ? (
                      <img
                        src={resolveMediaUrl(film.thumbnailUrl)}
                        alt={film.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                      />
                    ) : (
                      <EditorialPlaceholder label={film.title} sublabel="Film" aspect="aspect-video" />
                    )}
                    <div className="absolute inset-0 bg-black/35 flex items-center justify-center group-hover:bg-black/20 transition">
                      <span className="w-12 h-12 rounded-full border border-[#D4B46A] bg-[#0B0B0B]/75 flex items-center justify-center text-[#D4B46A] group-hover:scale-110 transition">
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4B46A]">
                      {film.category} • {film.location || 'Gujarat'}
                    </p>
                    <h3 className="mt-1 font-serif text-xl text-[#F7F3E8] group-hover:text-[#D4B46A] transition">
                      {film.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* 3D Wedding Album + About Orbit */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-xl bg-[#0B0B0B] rajvadi-border p-4 overflow-hidden">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,180,106,0.14),transparent_65%)]" />
                <ThreeAlbumViewer
                  materialPreset={albumPreset}
                  isOpen={albumOpen}
                  coverPhotoUrl={resolveMediaUrl(
                    featuredAlbums[0]?.coverImage?.url || '/uploads/public/demo/indian-bride-groom.jpg'
                  )}
                  leftSpreadUrl={resolveMediaUrl(
                    featuredAlbums[0]?.sampleSpreads?.[0]?.url || '/uploads/public/demo/haldi-ceremony.jpg'
                  )}
                  rightSpreadUrl={resolveMediaUrl(
                    featuredAlbums[0]?.sampleSpreads?.[1]?.url || '/uploads/public/demo/gujarati-kanyadaan.jpg'
                  )}
                  className="w-full h-80 sm:h-[400px]"
                />
                <div className="border-t border-white/10 pt-4 px-2 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'leather', label: 'Leather' },
                      { id: 'acrylic', label: 'Acrylic' },
                      { id: 'velvet', label: 'Royal Maroon' },
                      { id: 'linen', label: 'Linen' },
                    ].map((mat) => (
                      <button
                        key={mat.id}
                        type="button"
                        onClick={() => setAlbumPreset(mat.id)}
                        className={`px-3 py-1.5 text-[11px] uppercase tracking-wider border transition ${
                          albumPreset === mat.id
                            ? 'bg-[#D4B46A] text-[#0B0B0B] border-[#D4B46A] font-semibold'
                            : 'border-white/15 text-[#B6B0A5] hover:border-[#D4B46A]'
                        }`}
                      >
                        {mat.label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setAlbumOpen((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-[#D4B46A]/60 text-xs text-[#D4B46A] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
                  >
                    <BookOpen className="w-3.5 h-3.5" /> {albumOpen ? 'Close Cover' : 'Open 3D Album'}
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <SectionHeading
                align="left"
                eyebrow="Heirloom Craftsmanship & Studio"
                title="Bespoke 3D Albums & Gujarati Storytelling"
                subtitle="Led by Anish Sinh (with @jay_video__81), we pair hands-on wedding coverage across Gujarat with custom archival albums you can preview in 3D."
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {featuredAlbums.slice(0, 4).map((alb) => (
                  <div key={alb._id} className="rounded-lg p-4 bg-[#0B0B0B] border border-white/10">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4B46A]">{alb.category}</p>
                    <p className="font-serif text-lg text-[#F7F3E8] mt-0.5">{alb.title}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/albums"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#F7F3E8] transition"
                >
                  Explore Albums <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#D4B46A] text-xs uppercase tracking-[0.2em] text-[#F7F3E8] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
                >
                  About Anish Sinh
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. How We Quote — 4-Step Process Grid */}
      <section className="py-20 sm:py-28 bg-[#0B0B0B] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Process"
            title="How We Quote"
            subtitle="No arbitrary fixed pricing tables — every Gujarati wedding gets a transparent proposal shaped around its rituals."
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {QUOTE_STEPS.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.step}
                  className={`relative rounded-xl p-7 flex flex-col justify-between min-h-[260px] overflow-hidden ${
                    s.highlighted
                      ? 'bg-[#171717] border-2 border-[#D4B46A]'
                      : 'bg-[#171717]/75 rajvadi-border'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        s.highlighted
                          ? 'bg-[#D4B46A] text-[#0B0B0B]'
                          : 'border border-[#D4B46A]/40 text-[#D4B46A]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#D4B46A]/15 text-[10px] uppercase tracking-widest text-[#D4B46A] font-semibold">
                      {s.step}
                    </span>
                  </div>

                  <div className="mt-6">
                    <h3
                      className={`font-serif text-2xl ${
                        s.highlighted ? 'text-[#D4B46A]' : 'text-[#F7F3E8]'
                      }`}
                    >
                      {s.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#B6B0A5] leading-relaxed">{s.desc}</p>
                  </div>

                  <span className="pointer-events-none absolute -bottom-3 right-4 font-serif text-7xl text-[#D4B46A]/10 select-none">
                    {s.num}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={openAvailabilityModal}
              className="px-8 py-4 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#F7F3E8] transition"
            >
              Check Availability for Your Date
            </button>
          </div>
        </div>
      </section>

      {/* 8. Instagram Reels & 9:16 Highlights */}
      <section className="py-20 sm:py-24 bg-[#171717]/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            eyebrow="Reels & Highlights"
            title={social.instagramHandle || '@rajvadi__anish_sinh__81'}
            subtitle="Vertical 9:16 wedding reels, embedded Instagram highlights, and Gujarati celebrations."
          />

          <ReelsShowcase
            reels={social.instagramReels || []}
            instagramUrl={social.instagramUrl}
            instagramHandle={social.instagramHandle}
          />

          <div className="mt-8">
            <a
              href={social.instagramUrl || 'https://www.instagram.com/rajvadi__anish_sinh__81/'}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#D4B46A] text-xs uppercase tracking-[0.2em] text-[#F7F3E8] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
            >
              <Instagram className="w-4 h-4" /> Follow {social.instagramHandle || '@rajvadi__anish_sinh__81'}
            </a>
          </div>
        </div>
      </section>

      {/* 9. Verified Couple Reviews & FAQ Accordion */}
      <section className="py-20 sm:py-24 bg-[#0B0B0B] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div>
            <SectionHeading
              eyebrow="Testimonials"
              title="What Our Couples Say"
              subtitle="Genuine feedback published directly from couples we have photographed."
            />

            {testimonials.length > 0 ? (
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.slice(0, 3).map((review) => (
                  <div
                    key={review._id}
                    className="rounded-xl bg-[#171717] rajvadi-border p-7 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex gap-1 text-[#D4B46A] mb-4">
                        {Array.from({ length: review.rating || 5 }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                      <p className="font-serif text-lg text-[#F7F3E8]/90 italic leading-relaxed">
                        “{review.quote}”
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-white/10">
                      <p className="font-medium text-sm text-[#F7F3E8]">{review.clientName}</p>
                      <p className="text-[10px] uppercase tracking-widest text-[#D4B46A] mt-0.5">
                        Verified Couple{review.weddingLocation ? ` • ${review.weddingLocation}` : ''}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-10 max-w-2xl mx-auto rounded-xl bg-[#171717] rajvadi-border p-7 text-center">
                <p className="font-serif text-xl text-[#F7F3E8]">Verified Couple Reviews</p>
                <p className="mt-2 text-xs text-[#B6B0A5]">
                  Only real approved reviews appear here once published from the Studio Admin Dashboard.
                </p>
              </div>
            )}
          </div>

          <div>
            <SectionHeading eyebrow="Inquiries" title="Questions Couples Ask Us" className="mb-10" />
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* 10. Final Dual-CTA Conversion Banner */}
      <section className="py-20 sm:py-24 bg-[#161511] border-t border-[#D4B46A]/25">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#D4B46A] mb-3">Get In Touch</p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#F7F3E8]">
            Let’s Tell Your Wedding Story.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#B6B0A5] max-w-xl mx-auto">
            Tell us your date — we’ll confirm availability and craft a custom proposal for your Gujarati celebration.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={openAvailabilityModal}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#F7F3E8] transition"
            >
              Check Availability for Your Date
            </button>
            {waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackConversion('WhatsAppEnquiryClick', { source: 'home_cta' })}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-[#D4B46A] text-[#F7F3E8] text-xs uppercase tracking-[0.22em] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
              >
                <MessageCircle className="w-4 h-4" /> Book a Discovery Call
              </a>
            ) : (
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-[#D4B46A] text-[#F7F3E8] text-xs uppercase tracking-[0.22em] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
              >
                Book a Discovery Call
              </Link>
            )}
          </div>
        </div>
      </section>

      <Lightbox
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(-1)}
        onNavigate={setLightboxIdx}
      />
    </>
  );
}
