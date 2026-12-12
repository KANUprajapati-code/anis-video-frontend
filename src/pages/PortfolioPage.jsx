import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, ArrowRight } from 'lucide-react';
import { api, resolveMediaUrl } from '../utils/api';
import SeoHead from '../components/seo/SeoHead';
import SectionHeading from '../components/common/SectionHeading';
import EditorialPlaceholder from '../components/common/EditorialPlaceholder';
import Lightbox from '../components/common/Lightbox';

const CATEGORIES = [
  'All',
  'Wedding',
  'Pre-Wedding',
  'Engagement',
  'Haldi',
  'Mehndi',
  'Reception',
  'Cinematic Films',
  'Wedding Albums',
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [items, setItems] = useState([]);
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIdx, setLightboxIdx] = useState(-1);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      api.get('/public/portfolio', { params: { category: activeCategory } }),
      api.get('/public/stories'),
    ])
      .then(([pRes, sRes]) => {
        setItems(pRes.data.items || []);
        setStories(sRes.data.stories || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [activeCategory]);

  const lightboxItems = items
    .filter((i) => i.mediaType !== 'video' && i.imageUrl)
    .map((i) => ({
      src: resolveMediaUrl(i.imageUrl),
      title: i.title,
      category: i.category,
      alt: i.altText || i.title,
    }));

  return (
    <>
      <SeoHead
        title="Wedding Photography Portfolio | Rajvadi Anish Sinh Gujarat"
        description="Browse Gujarati wedding photography, pre-wedding shoots, Haldi, Mehndi, Reception portraits, and complete couple wedding stories."
        canonicalPath="/portfolio"
      />

      <div className="pt-28 pb-24 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Portfolio Archive"
            title="Real Celebrations & Editorial Frames"
            subtitle="Filter across Gujarati rituals, pre-wedding locations, and couple stories. Only client-approved work is displayed."
          />

          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.18em] border transition ${
                  activeCategory === cat
                    ? 'bg-[#D4B46A] text-[#0B0B0B] border-[#D4B46A] font-semibold'
                    : 'bg-[#171717] text-[#B6B0A5] border-white/10 hover:border-[#D4B46A]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="py-20 text-center text-sm text-[#B6B0A5]">Loading portfolio...</div>
          ) : items.length > 0 ? (
            <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
              {items.map((item) => {
                const lbIndex = lightboxItems.findIndex((x) => x.src === resolveMediaUrl(item.imageUrl));
                return (
                  <div
                    key={item._id}
                    onClick={() => {
                      if (item.mediaType !== 'video' && lbIndex >= 0) setLightboxIdx(lbIndex);
                    }}
                    className="break-inside-avoid group bg-[#171717] rajvadi-border overflow-hidden cursor-pointer"
                  >
                    {item.mediaType === 'video' && item.videoUrl ? (
                      <div className="relative aspect-video bg-black">
                        <video
                          src={resolveMediaUrl(item.videoUrl)}
                          poster={item.thumbnailUrl ? resolveMediaUrl(item.thumbnailUrl) : undefined}
                          controls
                          className="w-full h-full object-cover"
                        />
                        <Play className="absolute top-3 right-3 w-4 h-4 text-[#D4B46A]" />
                      </div>
                    ) : item.imageUrl ? (
                      <img
                        src={resolveMediaUrl(item.imageUrl)}
                        alt={item.altText || item.title}
                        loading="lazy"
                        className="w-full h-auto object-cover group-hover:scale-[1.03] transition duration-700"
                      />
                    ) : (
                      <EditorialPlaceholder label={item.title} sublabel={item.category} />
                    )}
                    <div className="p-4 flex items-center justify-between border-t border-white/5">
                      <div>
                        <p className="font-serif text-lg text-[#F7F3E8]">{item.title}</p>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4B46A]">
                          {item.category} • {item.location}
                        </p>
                      </div>
                      {item.storyId?.slug ? (
                        <Link
                          to={`/stories/${item.storyId.slug}`}
                          onClick={(e) => e.stopPropagation()}
                          className="text-xs text-[#D4B46A] hover:underline"
                        >
                          Story →
                        </Link>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {['Wedding Mandap', 'Pre-Wedding Heritage', 'Haldi & Mehndi'].map((lbl) => (
                <EditorialPlaceholder
                  key={lbl}
                  label={`${lbl} (${activeCategory})`}
                  sublabel="Upload Client-Approved Photos via Admin"
                />
              ))}
            </div>
          )}

          {/* Individual Wedding Stories Directory */}
          <div className="mt-24 pt-16 border-t border-white/10">
            <SectionHeading
              eyebrow="Couple Chronicles"
              title="Individual Wedding Stories"
              subtitle="Complete wedding stories featuring location, event chronology, photography gallery, film, and album."
            />

            {stories.length > 0 ? (
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {stories.map((story) => (
                  <Link
                    key={story._id}
                    to={`/stories/${story.slug}`}
                    className="group bg-[#171717] rajvadi-border overflow-hidden block"
                  >
                    <div className="aspect-[4/5] bg-[#0B0B0B] overflow-hidden">
                      {story.coverImage?.url ? (
                        <img
                          src={resolveMediaUrl(story.coverImage.url)}
                          alt={story.coupleNames}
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
                      <h3 className="mt-1.5 font-serif text-2xl text-[#F7F3E8]">{story.coupleNames}</h3>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#D4B46A]">
                        Read Story <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="mt-10 bg-[#171717] rajvadi-border p-8 text-center">
                <p className="font-serif text-2xl text-[#F7F3E8]">Wedding Stories Coming Soon</p>
                <p className="text-sm text-[#B6B0A5] mt-2">
                  Create couple stories in the Admin Dashboard under Portfolio &amp; Stories.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Lightbox
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(-1)}
        onNavigate={setLightboxIdx}
      />
    </>
  );
}
