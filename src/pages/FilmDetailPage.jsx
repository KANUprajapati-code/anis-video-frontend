import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin } from 'lucide-react';
import { api, resolveMediaUrl } from '../utils/api';
import SeoHead from '../components/seo/SeoHead';

export default function FilmDetailPage() {
  const { slug } = useParams();
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/public/films/${slug}`)
      .then((res) => setVideo(res.data.video))
      .catch(() => setVideo(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="pt-36 pb-24 text-center text-[#B6B0A5]">Loading film...</div>;
  if (!video) {
    return (
      <div className="pt-36 pb-24 text-center space-y-4">
        <h1 className="font-serif text-4xl text-[#F7F3E8]">Film Not Found</h1>
        <Link to="/films" className="text-xs uppercase tracking-widest text-[#D4B46A]">
          ← Back to Wedding Films
        </Link>
      </div>
    );
  }

  return (
    <>
      <SeoHead
        title={`${video.title} | Rajvadi Anish Sinh Wedding Films`}
        description={video.description || `${video.category} filmed in ${video.location}`}
        canonicalPath={`/films/${video.slug}`}
      />

      <div className="pt-28 pb-24 bg-[#0B0B0B]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/films"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#D4B46A] mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> All Wedding Films
          </Link>

          <p className="text-xs uppercase tracking-[0.22em] text-[#D4B46A]">{video.category}</p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-[#F7F3E8]">{video.title}</h1>
          <div className="mt-3 flex flex-wrap gap-5 text-xs text-[#B6B0A5]">
            {video.coupleNames ? <span>{video.coupleNames}</span> : null}
            {video.location ? (
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#D4B46A]" /> {video.location}
              </span>
            ) : null}
          </div>

          <div className="mt-8 bg-[#171717] rajvadi-border p-3 sm:p-4 aspect-video">
            {video.sourceType === 'self_hosted' ? (
              <video
                src={resolveMediaUrl(video.videoUrl)}
                poster={video.thumbnailUrl ? resolveMediaUrl(video.thumbnailUrl) : undefined}
                controls
                className="w-full h-full"
              />
            ) : (
              <iframe src={video.embedUrl} title={video.title} className="w-full h-full" allowFullScreen />
            )}
          </div>

          {video.description ? (
            <p className="mt-8 text-base text-[#B6B0A5] leading-relaxed">{video.description}</p>
          ) : null}

          <div className="mt-12 p-8 bg-[#171717] rajvadi-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl text-[#F7F3E8]">Want a Film Like This For Your Wedding?</h2>
              <p className="text-sm text-[#B6B0A5] mt-1">
                Check availability for your wedding dates across Gujarat and India.
              </p>
            </div>
            <Link
              to="/contact"
              className="px-6 py-3 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
