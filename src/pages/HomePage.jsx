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
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
        ) : hero.backgroundImageUrl ? (
          <img
            src={resolveMediaUrl(hero.backgroundImageUrl)}
            alt={settings?.brandName || 'Rajvadi Anish Sinh Wedding'}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
        ) : null}

        <div
          className={`absolute inset-0 bg-gradient-to-b ${
            isLight
              ? 'from-[#F7F3E8]/80 via-[#F7F3E8]/35 to-[#F7F3E8]'
              : 'from-[#0B0B0B]/70 via-[#0B0B0B]/55 to-[#0B0B0B]'
          }`}
        />
        <ThreeHeroCanvas className="absolute inset-0 w-full h-full" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center py-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-3 px-4 py-1.5 border border-[#D4B46A]/35 bg-[#171717]/70 backdrop-blur-sm mb-8"
          >
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#D4B46A]">
              {hero.culturalEyebrow || 'Gujarat • Rajwadi Heritage • Destination Weddings'}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="font-serif text-4xl sm:text-6xl lg:text-7xl font-medium text-[#F7F3E8] leading-[1.08] tracking-tight"
          >
            {hero.headline || 'Every Wedding Has a Story. We Capture Yours.'}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22 }}
            className="mt-6 text-base sm:text-lg text-[#B6B0A5] max-w-2xl mx-auto leading-relaxed"
          >
            {hero.subheading ||
              'Wedding Photography & Cinematic Films Crafted to Preserve Your Most Beautiful Memories.'}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.34 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/portfolio"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 border border-[#D4B46A] text-[#F7F3E8] text-xs uppercase tracking-[0.22em] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
            >
              Explore Our Work <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#F7F3E8] transition"
            >
              Book Your Wedding
            </Link>
          </motion.div>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10 pt-8 text-left">
            {GUJARATI_RITUAL_PILLARS.map((pillar) => (
              <div key={pillar.title} className="px-4 py-3 bg-[#171717]/60 border border-[#D4B46A]/15">
                <p className="text-xs text-[#D4B46A] tracking-wider">{pillar.gujarati}</p>
                <p className="font-serif text-lg text-[#F7F3E8] mt-0.5">{pillar.title}</p>
                <p className="text-xs text-[#B6B0A5] mt-1">{pillar.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    onClick={() => lbIndex >= 0 && setLightboxIdx(lbIndex)}
                    className="break-inside-avoid group relative overflow-hidden bg-[#171717] rajvadi-border cursor-pointer"
                  >
                    {item.imageUrl ? (
                      <img
                        src={resolveMediaUrl(item.imageUrl)}
                        alt={item.altText || item.title}
                        loading="lazy"
                        className="w-full h-auto object-cover group-hover:scale-[1.03] transition duration-700"
                      />
                    ) : (
                      <EditorialPlaceholder label={item.title} sublabel={item.category} />
                    )}
                    <div className="p-4 flex items-center justify-between bg-[#0B0B0B]/85 border-t border-white/5">
                      <div>
                        <p className="font-serif text-lg text-[#F7F3E8]">{item.title}</p>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4B46A]">
                          {item.category} • {item.location}
                        </p>
                      </div>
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
              <Link
                key={service._id || service.slug}
                to={`/services/${service.slug}`}
                className="group bg-[#171717] rajvadi-border p-7 hover:border-[#D4B46A]/70 transition flex flex-col justify-between"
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
                  View Service <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                </span>
              </Link>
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
              <div className="rajvadi-border p-3 bg-[#0B0B0B]">
                <img
                  src={resolveMediaUrl(about.portraitUrl)}
                  alt={about.photographerName || 'Anish Sinh'}
                  className="w-full aspect-[4/5] object-cover"
                />
              </div>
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
              featuredStories.slice(0, 3).map((story) => (
                <Link
                  key={story._id}
                  to={`/stories/${story.slug}`}
                  className="group bg-[#171717] rajvadi-border overflow-hidden block"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-[#0B0B0B]">
                    {story.coverImage?.url ? (
                      <img
                        src={resolveMediaUrl(story.coverImage.url)}
                        alt={story.coverImage.alt || story.coupleNames}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                      />
                    ) : (
                      <EditorialPlaceholder label={story.coupleNames} sublabel={story.weddingLocation} />
                    )}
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
            <div className="bg-[#0B0B0B] rajvadi-border p-4">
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

      {/* 9. Instagram Gallery Showcase (@rajvadi__anish_sinh__81) */}
      <section className="py-20 sm:py-24 bg-[#171717]/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            eyebrow="Follow Our Latest Work"
            title={social.instagramHandle || '@rajvadi__anish_sinh__81'}
            subtitle="Daily behind-the-scenes frames from Kutch shoots, Rajwadi bridal portraits, drone reels, and Gujarati wedding celebrations."
          />

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { tag: 'KUTCH', title: 'White Rann & Heritage' },
              { tag: 'BRIDE', title: 'Enfolded • Jaymin & Himanshi' },
              { tag: 'PRE-WEDDING', title: 'Parth & Vidhi • JV Anish' },
              { tag: 'RING STORY', title: 'Engagement & Gol Dhana' },
              { tag: 'DRONE SHOOTS', title: 'Aerial Mandap & Baraat' },
              { tag: 'BTS & REELS', title: 'Gimbal Cinema In Action' },
            ].map((item) => (
              <a
                key={item.tag}
                href={social.instagramUrl || 'https://www.instagram.com/rajvadi__anish_sinh__81/'}
                target="_blank"
                rel="noreferrer"
                className="group aspect-square bg-[#171717] rajvadi-border flex flex-col items-center justify-center p-4 hover:border-[#D4B46A] transition"
              >
                <Instagram className="w-5 h-5 text-[#D4B46A] mb-2 group-hover:scale-110 transition" />
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#F7F3E8] font-medium">
                  {item.tag}
                </span>
                <span className="text-[11px] text-[#B6B0A5] mt-1 line-clamp-2">{item.title}</span>
              </a>
            ))}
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
