import React, { useState } from 'react';
import { Play, Instagram, X, ExternalLink, Volume2, VolumeX } from 'lucide-react';
import { resolveMediaUrl } from '../../utils/api';

const DEFAULT_REELS = [
  {
    id: 'reel-1',
    tag: 'MANDAP • AHMEDABAD',
    title: 'Gujarati Kanyadaan & Rituals',
    posterImageUrl: '/uploads/public/demo/gujarati-kanyadaan.jpg',
    videoUrl: '/uploads/public/demo/demo-royal-mandap-film.mp4',
    instagramPostUrl: 'https://www.instagram.com/rajvadi__anish_sinh__81/',
  },
  {
    id: 'reel-2',
    tag: 'BRIDE & GROOM • VADODARA',
    title: 'Royal Varmala Moments',
    posterImageUrl: '/uploads/public/demo/indian-bride-groom.jpg',
    videoUrl: '/uploads/public/demo/demo-royal-mandap-film.mp4',
    instagramPostUrl: 'https://www.instagram.com/rajvadi__anish_sinh__81/',
  },
  {
    id: 'reel-3',
    tag: 'HALDI • SURAT',
    title: 'Sunlit Pithi Blessings',
    posterImageUrl: '/uploads/public/demo/haldi-ceremony.jpg',
    videoUrl: '/uploads/public/demo/demo-haldi-mehndi-teaser.mp4',
    instagramPostUrl: 'https://www.instagram.com/rajvadi__anish_sinh__81/',
  },
  {
    id: 'reel-4',
    tag: 'GARBA • GUJARAT',
    title: 'Monochrome Garba Energy',
    posterImageUrl: '/uploads/public/demo/gujarati-garba.jpg',
    videoUrl: '/uploads/public/demo/demo-prewedding-kutch-film.mp4',
    instagramPostUrl: 'https://www.instagram.com/rajvadi__anish_sinh__81/',
  },
  {
    id: 'reel-5',
    tag: 'MEHNDI • RAJKOT',
    title: 'Bridal Mehndi & Sacred Thread',
    posterImageUrl: '/uploads/public/demo/couple-portrait.jpg',
    videoUrl: '/uploads/public/demo/demo-haldi-mehndi-teaser.mp4',
    instagramPostUrl: 'https://www.instagram.com/rajvadi__anish_sinh__81/',
  },
];

function getInstagramEmbedUrl(url = '') {
  const match = String(url).match(/instagram\.com\/(?:reel|p|tv)\/([A-Za-z0-9_-]+)/);
  return match ? `https://www.instagram.com/p/${match[1]}/embed/` : '';
}

export default function ReelsShowcase({ reels = [], instagramUrl, instagramHandle }) {
  const [activeReel, setActiveReel] = useState(null);
  const [muted, setMuted] = useState(true);

  const items = reels.length > 0 ? reels : DEFAULT_REELS;

  return (
    <>
      <div className="mt-12 flex lg:grid lg:grid-cols-5 gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
        {items.map((reel, idx) => {
          const poster = resolveMediaUrl(reel.posterImageUrl || '/uploads/public/demo/indian-bride-groom.jpg');
          const videoSrc = reel.videoUrl ? resolveMediaUrl(reel.videoUrl) : '';
          const embedSrc = getInstagramEmbedUrl(reel.instagramPostUrl);

          return (
            <div
              key={reel._id || reel.id || idx}
              onClick={() => setActiveReel({ ...reel, poster, videoSrc, embedSrc })}
              className="snap-start shrink-0 w-60 sm:w-64 lg:w-auto group relative aspect-[9/16] bg-[#171717] rajvadi-border overflow-hidden cursor-pointer"
            >
              <img
                src={poster}
                alt={reel.title || 'Wedding Reel'}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />

              {/* Subtle vertical Reels gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30" />

              {/* Top Reel badge */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                <span className="px-2.5 py-1 bg-black/55 backdrop-blur-sm border border-[#D4B46A]/40 text-[10px] uppercase tracking-[0.18em] text-[#D4B46A]">
                  {reel.tag || 'REEL'}
                </span>
                <span className="w-8 h-8 rounded-full bg-black/55 border border-white/25 flex items-center justify-center text-white group-hover:bg-[#D4B46A] group-hover:text-[#0B0B0B] transition">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
              </div>

              {/* Bottom caption */}
              <div className="absolute bottom-3 left-3 right-3 text-left">
                <p className="font-serif text-xl text-white leading-snug">{reel.title}</p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#D4B46A]">
                  <Instagram className="w-3 h-3" /> {instagramHandle || '@rajvadi__anish_sinh__81'}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* 9:16 Full-Height Reel Modal Player */}
      {activeReel ? (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveReel(null)}
        >
          <div
            className="relative w-full max-w-sm aspect-[9/16] bg-[#0B0B0B] rajvadi-border overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
              {activeReel.videoSrc && !activeReel.embedSrc ? (
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  className="p-2 bg-black/70 border border-white/20 text-white hover:border-[#D4B46A]"
                  aria-label="Toggle sound"
                >
                  {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                className="p-2 bg-black/70 border border-white/20 text-white hover:border-[#D4B46A]"
                aria-label="Close reel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeReel.embedSrc ? (
              <iframe
                src={activeReel.embedSrc}
                title={activeReel.title || 'Instagram Reel'}
                className="w-full h-full bg-white"
                allowFullScreen
              />
            ) : activeReel.videoSrc ? (
              <video
                src={activeReel.videoSrc}
                poster={activeReel.poster}
                autoPlay
                loop
                muted={muted}
                playsInline
                controls
                className="w-full h-full object-cover"
              />
            ) : (
              <img src={activeReel.poster} alt={activeReel.title} className="w-full h-full object-cover" />
            )}

            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/95 to-transparent p-4 flex items-center justify-between gap-2 pointer-events-none">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-[#D4B46A]">{activeReel.tag}</p>
                <p className="font-serif text-lg text-white">{activeReel.title}</p>
              </div>
              <a
                href={activeReel.instagramPostUrl || instagramUrl || 'https://www.instagram.com/rajvadi__anish_sinh__81/'}
                target="_blank"
                rel="noreferrer"
                className="pointer-events-auto inline-flex items-center gap-1 px-3 py-1.5 bg-[#D4B46A] text-[#0B0B0B] text-[10px] uppercase tracking-wider font-semibold"
              >
                Instagram <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
