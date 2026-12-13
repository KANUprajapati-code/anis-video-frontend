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
} from 'lucide-react';
import SeoHead from '../components/seo/SeoHead';
import ThreeHeroCanvas from '../components/three/ThreeHeroCanvas';
import ThreeAlbumViewer from '../components/three/ThreeAlbumViewer';
import ThreeGujaratOrbit from '../components/three/ThreeGujaratOrbit';
import SectionHeading from '../components/common/SectionHeading';
import EditorialPlaceholder from '../components/common/EditorialPlaceholder';
import Lightbox from '../components/common/Lightbox';
import ReelsShowcase from '../components/common/ReelsShowcase';
import MarqueeStrip from '../components/common/MarqueeStrip';
import { useSiteData } from '../context/SiteContext';
import { useTheme } from '../context/ThemeContext';
import { resolveMediaUrl } from '../utils/api';
import { trackConversion } from '../utils/analytics';

const GUJARATI_RITUAL_PILLARS = [
  { gujarati: 'મંડપ મુહૂર્ત', title: 'Mandap & Sacred Rituals', note: 'Ganesh Sthapana, Kanyadaan, Hast Milap & Saat Phera' },
  { gujarati: 'પીઠી અને મહેંદી', title: 'Sunlit Pithi & Mehndi', note: 'Turmeric traditions, folk melodies & heirloom details' },
  { gujarati: 'રાજવાડી પ્રી-વેડિંગ', title: 'Kutch & Heritage Shoots', note: 'Stepwells, White Rann, palaces & golden hour cinema' },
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

      {/* 1. Full-Screen Cinematic Three.js Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0B0B0B] pt-20">
        {hero.backgroundVideoUrl ? (
          <video
            src={resolveMediaUrl(hero.backgroundVideoUrl)}
            poster={hero.backgroundImageUrl ? resolveMediaUrl(hero.backgroundImageUrl) : undefined}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover opacity-50 scale-[1.02]"
          />
        ) : hero.backgroundImageUrl ? (
          <img
            src={resolveMediaUrl(hero.backgroundImageUrl)}
            alt={settings?.brandName || 'Rajvadi Anish Sinh Wedding'}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
        ) : null}

        <div
          className={`absolute inset-0 bg-gradient-to-b ${
            isLight
              ? 'from-[#FAF6EE]/82 via-[#FAF6EE]/45 to-[#FAF6EE]'
              : 'from-[#0B0B0B]/75 via-[#0B0B0B]/40 to-[#0B0B0B]'
          }`}
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(11,11,11,0.65)_100%)]" />
        <ThreeHeroCanvas className="absolute inset-0 w-full h-full" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center py-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 px-5 py-2 border border-[#D4B46A]/45 bg-[#171717]/65 backdrop-blur-md mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4B46A]" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4B46A]">
              {hero.culturalEyebrow || 'Gujarat • Rajwadi Heritage • Destination Weddings'}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl sm:text-6xl lg:text-[4.75rem] font-medium text-[#F7F3E8] leading-[1.06] tracking-tight"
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-base sm:text-lg text-[#F7F3E8]/85 max-w-2xl mx-auto leading-relaxed"
          >
            {hero.subheading ||
              'Wedding Photography & Cinematic Films Crafted to Preserve Your Most Beautiful Memories.'}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/portfolio"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 border border-[#D4B46A] bg-[#0B0B0B]/55 backdrop-blur-sm text-[#F7F3E8] text-xs uppercase tracking-[0.22em] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition duration-300"
            >
              Explore Our Work <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#F7F3E8] transition duration-300 shadow-[0_10px_30px_-10px_rgba(212,180,106,0.5)]"
            >
              Book Your Wedding
            </Link>
          </motion.div>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/15 pt-8 text-left">
            {GUJARATI_RITUAL_PILLARS.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 + i * 0.1 }}
                className="px-5 py-4 bg-[#171717]/65 backdrop-blur-md border border-[#D4B46A]/20 hover:border-[#D4B46A]/60 transition"
              >
                <p className="text-xs text-[#D4B46A] tracking-wider">{pillar.gujarati}</p>
                <p className="font-serif text-lg text-[#F7F3E8] mt-0.5">{pillar.title}</p>
                <p className="text-xs text-[#B6B0A5] mt-1">{pillar.note}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            className="mt-10 hidden sm:flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#D4B46A]/80"
          >
            <span>Scroll</span>
            <span className="w-[1px] h-7 bg-gradient-to-b from-[#D4B46A] to-transparent" />
          </motion.div>
        </div>
      </section>

      <MarqueeStrip />

      {/* 2. Featured Wedding Films */}
      <section className="py-20 sm:py-28 bg-[#0B0B0B] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Cinematic Storytelling"
            title="Featured Wedding Films"
            subtitle="Motion, natural vows, folk rhythms, and royal Gujarati ceremony cinema crafted to make you relive the emotion."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredVideos.length > 0 ? (
              featuredVideos.slice(0, 3).map((film) => (
                <Link
                  key={film._id}
                  to={`/films/${film.slug}`}
                  className="group bg-[#171717] rajvadi-border overflow-hidden block"
                >
                  <div className="relative aspect-video bg-[#0B0B0B] overflow-hidden">
                    {film.thumbnailUrl ? (
                      <img
                        src={resolveMediaUrl(film.thumbnailUrl)}
                        alt={film.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                      />
                    ) : (
                      <EditorialPlaceholder label={film.title} sublabel="Cinematic Film Preview" aspect="aspect-video" />
                    )}
                    <div className="absolute inset-0 bg-black/35 flex items-center justify-center group-hover:bg-black/20 transition">
                      <span className="w-14 h-14 rounded-full border border-[#D4B46A] bg-[#0B0B0B]/70 flex items-center justify-center text-[#D4B46A] group-hover:scale-110 transition">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4B46A]">
                      {film.category} • {film.location || 'Gujarat'}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl text-[#F7F3E8] group-hover:text-[#D4B46A] transition">
                      {film.title}
                    </h3>
                    {film.coupleNames ? (
                      <p className="mt-1 text-xs text-[#B6B0A5]">{film.coupleNames}</p>
                    ) : null}
                  </div>
                </Link>
              ))
            ) : (
              ['Mandap Cinema Preview', 'Pre-Wedding Heritage Film', 'Reception & Garba Teaser'].map((slot) => (
                <div key={slot} className="bg-[#171717] rajvadi-border overflow-hidden">
                  <EditorialPlaceholder
                    label={slot}
                    sublabel="Add YouTube / Vimeo / Video in Admin"
                    aspect="aspect-video"
                  />
                  <div className="p-5 flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.18em] text-[#B6B0A5]">
                      Client Film Slot
                    </span>
                    <Link to="/films" className="text-xs text-[#D4B46A] hover:underline">
                      Films Gallery →
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/films"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#D4B46A]/50 text-xs uppercase tracking-[0.2em] text-[#F7F3E8] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
            >
              Watch All Wedding Films <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Featured Photography Portfolio (Masonry) */}
      <section className="py-20 sm:py-28 bg-[#171717]/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Curated Portfolio"
            title="Timeless Wedding Frames"
            subtitle="Real client-approved moments from Gujarati weddings, editorial bridal portraits, Haldi festivities, and destination shoots."
          />

          {featuredPortfolio.length > 0 ? (
            <div className="mt-14 columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
              {featuredPortfolio.map((item) => {
                const lbIndex = lightboxItems.findIndex((x) => x.src === resolveMediaUrl(item.imageUrl));
                return (
                  <motion.div
                    key={item._id}
                    initial={{ opacity: 0, y: 24, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => lbIndex >= 0 && setLightboxIdx(lbIndex)}
                    className="break-inside-avoid group relative overflow-hidden bg-[#171717] rajvadi-border cursor-pointer"
                  >
                    {item.imageUrl ? (
                      <img
                        src={resolveMediaUrl(item.imageUrl)}
                        alt={item.altText || item.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto object-cover group-hover:scale-105 transition duration-700 ease-out"
                      />
                    ) : (
                      <EditorialPlaceholder label={item.title} sublabel={item.category} />
                    )}
                    <div className="p-4 sm:absolute sm:inset-x-0 sm:bottom-0 sm:bg-gradient-to-t sm:from-black/90 sm:via-black/55 sm:to-transparent sm:pt-12 sm:opacity-95 group-hover:opacity-100 transition duration-500">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#D4B46A]">
                        {item.category} • {item.location}
                      </p>
                      <p className="font-serif text-lg sm:text-xl text-white mt-0.5">{item.title}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { label: 'Bridal Rajwadi Portraits', cat: 'Wedding' },
                { label: 'Kutch & Heritage Pre-Wedding', cat: 'Pre-Wedding' },
                { label: 'Pithi & Mehndi Colours', cat: 'Haldi' },
                { label: 'Hast Milap & Mandap', cat: 'Traditional' },
              ].map((slot) => (
                <EditorialPlaceholder
                  key={slot.label}
                  label={slot.label}
                  sublabel={`${slot.cat} • Upload Real Work in Admin`}
                  aspect="aspect-[3/4]"
                />
              ))}
            </div>
          )}

          <div className="mt-12 text-center">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#F7F3E8] transition"
            >
              Explore Full Portfolio <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Services Overview */}
      <section className="py-20 sm:py-28 bg-[#0B0B0B] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Offerings"
            title="Every Celebration Covered With Precision"
            subtitle="Confirmed photography, cinema, aerial drone, and heirloom album services tailored for Indian & Gujarati weddings."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 6).map((service, idx) => (
              <motion.div
                key={service._id || service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (idx % 3) * 0.08 }}
              >
                <Link
                  to={`/services/${service.slug}`}
                  className="group h-full bg-[#171717] rajvadi-border p-7 hover:border-[#D4B46A] hover:-translate-y-1 transition duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-serif text-2xl text-[#D4B46A]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <Sparkles className="w-4 h-4 text-[#D4B46A]/60 group-hover:text-[#D4B46A] transition" />
                    </div>
                    {service.gujaratiSubtitle ? (
                      <p className="text-[11px] text-[#D4B46A]/90 mb-1.5">{service.gujaratiSubtitle}</p>
                    ) : null}
                    <h3 className="font-serif text-2xl text-[#F7F3E8] group-hover:text-[#D4B46A] transition">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#B6B0A5] leading-relaxed">{service.shortDescription}</p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#D4B46A]">
                    View Service <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#D4B46A] hover:text-white transition"
            >
              Explore All Confirmed Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. About the Photographer + Three.js Gujarat Coverage Orbit */}
      <section className="py-20 sm:py-28 bg-[#171717]/50 border-t border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative">
            {about.portraitUrl ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="rajvadi-border rajvadi-arch p-3 bg-[#0B0B0B] overflow-hidden"
              >
                <img
                  src={resolveMediaUrl(about.portraitUrl)}
                  alt={about.photographerName || 'Anish Sinh'}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[4/5] object-cover rajvadi-arch"
                />
              </motion.div>
            ) : (
              <div className="relative bg-[#0B0B0B] rajvadi-border p-6">
                <ThreeGujaratOrbit className="w-full h-80 sm:h-96" />
                <div className="text-center pt-2 border-t border-white/10">
                  <p className="font-serif text-xl text-[#F7F3E8]">
                    {about.photographerName || 'Anish Sinh'}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4B46A] mt-1">
                    Gujarat • Kutch • Ahmedabad • Pan-India
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              align="left"
              eyebrow="Meet the Studio"
              title={about.headline || 'Rooted in Gujarat’s Royal Heritage, Crafted for Timeless Love Stories.'}
            />
            <p className="text-sm sm:text-base text-[#B6B0A5] leading-relaxed">{about.brandStory}</p>
            <p className="text-sm sm:text-base text-[#B6B0A5] leading-relaxed">{about.philosophy}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              {(contact.servedLocations || ['Gujarat', 'Ahmedabad', 'Kutch', 'Vadodara', 'Surat']).map((loc) => (
                <span
                  key={loc}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0B0B0B] border border-[#D4B46A]/25 text-xs text-[#F7F3E8]"
                >
                  <MapPin className="w-3 h-3 text-[#D4B46A]" /> {loc}
                </span>
              ))}
            </div>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#D4B46A] text-xs uppercase tracking-[0.2em] text-[#F7F3E8] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
              >
                Read Our Story <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Wedding Stories */}
      <section className="py-20 sm:py-28 bg-[#0B0B0B] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Real Celebrations"
            title="Wedding Stories"
            subtitle="Complete multi-day couple chronicles combining photography galleries, cinematic films, and heirloom albums."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredStories.length > 0 ? (
              featuredStories.slice(0, 3).map((story, idx) => (
                <motion.div
                  key={story._id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <Link
                    to={`/stories/${story.slug}`}
                    className="group bg-[#171717] rajvadi-border overflow-hidden block hover:-translate-y-1 transition duration-300"
                  >
                    <div className="p-4 pb-0">
                      <div className="aspect-[4/5] overflow-hidden bg-[#0B0B0B] rajvadi-arch border border-[#D4B46A]/20">
                        {story.coverImage?.url ? (
                          <img
                            src={resolveMediaUrl(story.coverImage.url)}
                            alt={story.coverImage.alt || story.coupleNames}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                          />
                        ) : (
                          <EditorialPlaceholder label={story.coupleNames} sublabel={story.weddingLocation} />
                        )}
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4B46A]">
                        {story.weddingLocation} • {story.eventType}
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl text-[#F7F3E8] group-hover:text-[#D4B46A] transition">
                        {story.coupleNames}
                      </h3>
                      {story.summary ? (
                        <p className="mt-2 text-xs text-[#B6B0A5] line-clamp-2">{story.summary}</p>
                      ) : null}
                    </div>
                  </Link>
                </motion.div>
              ))
            ) : (
              <div className="md:col-span-3 bg-[#171717] rajvadi-border p-10 text-center">
                <p className="font-serif text-2xl text-[#F7F3E8]">
                  Real Couple Wedding Stories Ready to Publish
                </p>
                <p className="mt-2 text-sm text-[#B6B0A5] max-w-xl mx-auto">
                  Publish client-approved wedding stories with couple names, location, event dates,
                  and films directly from the Studio Admin Dashboard.
                </p>
                <Link
                  to="/portfolio"
                  className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#D4B46A]"
                >
                  View Portfolio Directory <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 7. Interactive 3D Premium Wedding Album Showcase */}
      <section className="py-20 sm:py-28 bg-[#171717]/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="relative bg-[#0B0B0B] rajvadi-border p-4 overflow-hidden">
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
                className="w-full h-80 sm:h-[420px]"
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
              <p className="text-[11px] text-[#B6B0A5]/70 text-center mt-3">
                Drag anywhere on the 3D album to inspect in 360°
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              align="left"
              eyebrow="Heirloom Craftsmanship"
              title="Bespoke Wedding Albums & Prints"
              subtitle="Clean, uncrowded editorial spreads crafted in premium leather, crystal acrylic, linen, and companion family editions."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {featuredAlbums.slice(0, 4).map((alb) => (
                <div key={alb._id} className="p-4 bg-[#0B0B0B] border border-white/10">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4B46A]">{alb.category}</p>
                  <p className="font-serif text-lg text-[#F7F3E8] mt-1">{alb.title}</p>
                </div>
              ))}
            </div>
            <Link
              to="/albums"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#F7F3E8] transition"
            >
              Explore Album Collection <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Client Testimonials (Verified Real Reviews Only) */}
      <section className="py-20 sm:py-24 bg-[#0B0B0B] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Words From Couples"
            title="Verified Client Experiences"
            subtitle="We publish only genuine testimonials shared directly by couples and families we have photographed."
          />

          {testimonials.length > 0 ? (
            <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.slice(0, 6).map((review) => (
                <div key={review._id} className="bg-[#171717] rajvadi-border p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex gap-1 text-[#D4B46A] mb-4">
                      {Array.from({ length: review.rating || 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm text-[#F7F3E8]/90 leading-relaxed italic">“{review.quote}”</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/10">
                    <p className="font-serif text-lg text-[#F7F3E8]">{review.clientName}</p>
                    <p className="text-xs text-[#D4B46A]">
                      {review.coupleTitle || review.eventType}
                      {review.weddingLocation ? ` • ${review.weddingLocation}` : ''}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-12 max-w-2xl mx-auto bg-[#171717] rajvadi-border p-8 text-center">
              <p className="font-serif text-xl text-[#F7F3E8]">Real Client Reviews Coming Soon</p>
              <p className="mt-2 text-sm text-[#B6B0A5]">
                In keeping with our authenticity commitment, verified couple reviews appear here once
                approved and published from the Admin Dashboard.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 9. Instagram Reels & Vertical Story Showcase (@rajvadi__anish_sinh__81) */}
      <section className="py-20 sm:py-24 bg-[#171717]/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            eyebrow="Reels & Highlights"
            title={social.instagramHandle || '@rajvadi__anish_sinh__81'}
            subtitle="Vertical 9:16 wedding reels, Gujarati ritual highlights, and behind-the-scenes moments. Tap any reel to play or open on Instagram."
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

      {/* 10. WhatsApp & Booking Enquiry CTA */}
      <section className="py-20 sm:py-24 bg-[#0B0B0B] border-t border-[#D4B46A]/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-[#D4B46A] mb-3">
            Reserve Your Wedding Dates
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#F7F3E8]">
            Let’s Preserve Your Family’s Celebration
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#B6B0A5] max-w-2xl mx-auto">
            Share your wedding dates, venues across Gujarat or India, and rituals to receive a bespoke
            photography &amp; cinematography proposal.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#F7F3E8] transition"
            >
              Request Custom Quotation
            </Link>
            {waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackConversion('WhatsAppEnquiryClick', { source: 'home_cta' })}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 border border-[#D4B46A] text-[#F7F3E8] text-xs uppercase tracking-[0.22em] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
              >
                <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
              </a>
            ) : null}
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
