import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Sparkles } from 'lucide-react';
import { api, resolveMediaUrl } from '../utils/api';
import SeoHead from '../components/seo/SeoHead';
import EditorialPlaceholder from '../components/common/EditorialPlaceholder';
import Lightbox from '../components/common/Lightbox';

export default function WeddingStoryPage() {
  const { slug } = useParams();
  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lightboxIdx, setLightboxIdx] = useState(-1);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/public/stories/${slug}`)
      .then((res) => setStory(res.data.story))
      .catch(() => setStory(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="pt-36 pb-24 text-center text-[#B6B0A5]">Loading story...</div>;
  if (!story) {
    return (
      <div className="pt-36 pb-24 text-center space-y-4">
        <h1 className="font-serif text-4xl text-[#F7F3E8]">Wedding Story Not Found</h1>
        <Link to="/portfolio" className="text-xs uppercase tracking-widest text-[#D4B46A]">
          ← Back to Portfolio
        </Link>
      </div>
    );
  }

  const gallery = (story.galleryImages || []).map((g, i) => ({
    src: resolveMediaUrl(g.url),
    alt: g.alt || `${story.coupleNames} frame ${i + 1}`,
    category: g.category || 'Wedding',
    title: story.coupleNames,
  }));

  return (
    <>
      <SeoHead
        title={`${story.coupleNames} — ${story.weddingLocation} | Rajvadi Anish Sinh`}
        description={story.summary || `${story.eventType} photographed in ${story.weddingLocation}.`}
        canonicalPath={`/stories/${story.slug}`}
      />

      <div className="pt-28 pb-24 bg-[#0B0B0B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#D4B46A] mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Portfolio
          </Link>

          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs uppercase tracking-[0.25em] text-[#D4B46A]">{story.eventType}</p>
            <h1 className="mt-2 font-serif text-4xl sm:text-6xl text-[#F7F3E8]">{story.coupleNames}</h1>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-6 text-xs text-[#B6B0A5] uppercase tracking-widest">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#D4B46A]" /> {story.weddingLocation}
              </span>
              {story.eventDate ? (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#D4B46A]" />{' '}
                  {new Date(story.eventDate).toLocaleDateString('en-IN', {
                    month: 'long',
                    year: 'numeric',
                  })}
                </span>
              ) : null}
            </div>
            {story.storyNarrative || story.summary ? (
              <p className="mt-6 text-sm sm:text-base text-[#B6B0A5] leading-relaxed">
                {story.storyNarrative || story.summary}
              </p>
            ) : null}
          </div>

          {story.cinematicFilmId ? (
            <div className="mt-14 bg-[#171717] rajvadi-border p-4 sm:p-6">
              <p className="text-xs uppercase tracking-[0.22em] text-[#D4B46A] mb-3">
                Cinematic Wedding Film
              </p>
              <div className="aspect-video bg-black">
                {story.cinematicFilmId.sourceType === 'self_hosted' ? (
                  <video
                    src={resolveMediaUrl(story.cinematicFilmId.videoUrl)}
                    controls
                    className="w-full h-full"
                  />
                ) : (
                  <iframe
                    src={story.cinematicFilmId.embedUrl}
                    title={story.cinematicFilmId.title}
                    className="w-full h-full"
                    allowFullScreen
                  />
                )}
              </div>
            </div>
          ) : null}

          <div className="mt-14">
            <h2 className="font-serif text-3xl text-[#F7F3E8] mb-6">Photography Gallery</h2>
            {gallery.length > 0 ? (
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
                {gallery.map((photo, idx) => (
                  <div
                    key={idx}
                    onClick={() => setLightboxIdx(idx)}
                    className="break-inside-avoid bg-[#171717] rajvadi-border overflow-hidden cursor-pointer"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="w-full h-auto object-cover hover:scale-[1.03] transition duration-500"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <EditorialPlaceholder label={story.coupleNames} sublabel="Upload Story Photos in Admin" />
            )}
          </div>

          {story.albumId ? (
            <div className="mt-14 bg-[#171717] rajvadi-border p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-[#D4B46A]" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#D4B46A]">Featured Album</p>
                  <p className="font-serif text-2xl text-[#F7F3E8]">{story.albumId.title}</p>
                </div>
              </div>
              <Link
                to="/albums"
                className="px-6 py-3 border border-[#D4B46A] text-xs uppercase tracking-[0.2em] text-[#D4B46A] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
              >
                Explore Albums
              </Link>
            </div>
          ) : null}
        </div>
      </div>

      <Lightbox
        items={gallery}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(-1)}
        onNavigate={setLightboxIdx}
      />
    </>
  );
}
