import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import { api, resolveMediaUrl } from '../utils/api';
import SeoHead from '../components/seo/SeoHead';
import SectionHeading from '../components/common/SectionHeading';
import EditorialPlaceholder from '../components/common/EditorialPlaceholder';
import ReelsShowcase from '../components/common/ReelsShowcase';
import { useSiteData } from '../context/SiteContext';

const FILM_CATEGORIES = [
  'All',
  'Wedding Film',
  'Highlight Teaser',
  'Pre-Wedding Film',
  'Traditional Ceremony',
  'Drone Reel',
];

export default function FilmsPage() {
  const { settings } = useSiteData();
  const social = settings?.social || {};
  const [category, setCategory] = useState('All');
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .get('/public/films', { params: { category } })
      .then((res) => setVideos(res.data.videos || []))
      .catch(() => setVideos([]))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <>
      <SeoHead
        title="Cinematic Wedding Films in Gujarat | Rajvadi Anish Sinh"
        description="Watch Gujarati wedding highlight films, pre-wedding cinema, and drone wedding reels by Rajvadi Anish Sinh."
        canonicalPath="/films"
      />

      <div className="pt-28 pb-24 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Cinema & Motion"
            title="Cinematic Wedding Films"
            subtitle="YouTube, Vimeo, and studio-hosted wedding films crafted with heartfelt storytelling across Gujarat."
          />

          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {FILM_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.18em] border transition ${
                  category === cat
                    ? 'bg-[#D4B46A] text-[#0B0B0B] border-[#D4B46A] font-semibold'
                    : 'bg-[#171717] text-[#B6B0A5] border-white/10 hover:border-[#D4B46A]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="py-20 text-center text-[#B6B0A5]">Loading wedding films...</div>
          ) : videos.length > 0 ? (
            <div className="mt-12 space-y-12">
              {videos[0] ? (
                <div className="bg-[#171717] rajvadi-border p-4 sm:p-6">
                  <div className="aspect-video bg-black">
                    {videos[0].sourceType === 'self_hosted' ? (
                      <video
                        src={resolveMediaUrl(videos[0].videoUrl)}
                        poster={videos[0].thumbnailUrl ? resolveMediaUrl(videos[0].thumbnailUrl) : undefined}
                        controls
                        className="w-full h-full"
                      />
                    ) : (
                      <iframe
                        src={videos[0].embedUrl}
                        title={videos[0].title}
                        className="w-full h-full"
                        allowFullScreen
                      />
                    )}
                  </div>
                  <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-[#D4B46A]">
                        {videos[0].category} • {videos[0].location}
                      </p>
                      <h2 className="font-serif text-3xl text-[#F7F3E8] mt-1">{videos[0].title}</h2>
                    </div>
                    <Link
                      to={`/films/${videos[0].slug}`}
                      className="px-6 py-3 border border-[#D4B46A] text-xs uppercase tracking-widest text-[#D4B46A] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
                    >
                      Open Film Page
                    </Link>
                  </div>
                </div>
              ) : null}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {videos.map((film) => (
                  <Link
                    key={film._id}
                    to={`/films/${film.slug}`}
                    className="group bg-[#171717] rajvadi-border overflow-hidden block"
                  >
                    <div className="relative aspect-video bg-black overflow-hidden">
                      {film.thumbnailUrl ? (
                        <img
                          src={resolveMediaUrl(film.thumbnailUrl)}
                          alt={film.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                      ) : (
                        <EditorialPlaceholder label={film.title} sublabel={film.category} aspect="aspect-video" />
                      )}
                      <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                        <span className="w-12 h-12 rounded-full border border-[#D4B46A] flex items-center justify-center text-[#D4B46A]">
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        </span>
                      </div>
                    </div>
                    <div className="p-5">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4B46A]">
                        {film.category} {film.duration ? `• ${film.duration}` : ''}
                      </p>
                      <h3 className="font-serif text-2xl text-[#F7F3E8] mt-1">{film.title}</h3>
                      {film.coupleNames ? (
                        <p className="text-xs text-[#B6B0A5] mt-1">{film.coupleNames}</p>
                      ) : null}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-12 bg-[#171717] rajvadi-border p-12 text-center">
              <p className="font-serif text-3xl text-[#F7F3E8]">Wedding Films Ready to Showcase</p>
              <p className="mt-3 text-sm text-[#B6B0A5] max-w-xl mx-auto">
                Add YouTube, Vimeo, or self-hosted wedding film URLs from the Studio Admin Dashboard
                to populate your cinematic video gallery.
              </p>
            </div>
          )}

          {/* 9:16 Vertical Wedding Reels Showcase */}
          <div className="mt-20 pt-16 border-t border-white/10 text-center">
            <SectionHeading
              eyebrow="Instagram & Vertical Cinema"
              title="Wedding Reels (9:16)"
              subtitle="Vertical wedding highlight reels and Gujarati celebration stories from @rajvadi__anish_sinh__81."
            />
            <ReelsShowcase
              reels={social.instagramReels || []}
              instagramUrl={social.instagramUrl}
              instagramHandle={social.instagramHandle}
            />
          </div>
        </div>
      </div>
    </>
  );
}
