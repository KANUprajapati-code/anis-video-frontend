import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { api, resolveMediaUrl } from '../utils/api';
import SeoHead from '../components/seo/SeoHead';
import EditorialPlaceholder from '../components/common/EditorialPlaceholder';
import EnquiryForm from '../components/common/EnquiryForm';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/public/services/${slug}`)
      .then((res) => setService(res.data.service))
      .catch(() => setService(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return <div className="pt-36 pb-24 text-center text-[#B6B0A5]">Loading service...</div>;
  }

  if (!service) {
    return (
      <div className="pt-36 pb-24 text-center space-y-4">
        <h1 className="font-serif text-4xl text-[#F7F3E8]">Service Not Available</h1>
        <Link to="/services" className="inline-block text-xs uppercase tracking-widest text-[#D4B46A]">
          ← Back to All Services
        </Link>
      </div>
    );
  }

  return (
    <>
      <SeoHead
        title={service.seoTitle || `${service.title} | Rajvadi Anish Sinh`}
        description={service.seoDescription || service.shortDescription}
        canonicalPath={`/services/${service.slug}`}
      />

      <div className="pt-28 pb-24 bg-[#0B0B0B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#D4B46A] mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> All Wedding Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-4">
              {service.coverImage?.url ? (
                <img
                  src={resolveMediaUrl(service.coverImage.url)}
                  alt={service.coverImage.alt || service.title}
                  className="w-full aspect-[4/5] object-cover rajvadi-border"
                />
              ) : (
                <EditorialPlaceholder label={service.title} sublabel="Upload Service Showcase Photo" />
              )}

              {service.galleryImages?.length ? (
                <div className="grid grid-cols-2 gap-4">
                  {service.galleryImages.map((img, i) => (
                    <img
                      key={i}
                      src={resolveMediaUrl(img.url)}
                      alt={img.alt || service.title}
                      loading="lazy"
                      className="w-full aspect-square object-cover rajvadi-border"
                    />
                  ))}
                </div>
              ) : null}
            </div>

            <div className="lg:col-span-6 space-y-6">
              {service.gujaratiSubtitle ? (
                <p className="text-xs uppercase tracking-[0.2em] text-[#D4B46A]">{service.gujaratiSubtitle}</p>
              ) : null}
              <h1 className="font-serif text-4xl sm:text-5xl text-[#F7F3E8] leading-tight">
                {service.title}
              </h1>
              <p className="text-base text-[#B6B0A5] leading-relaxed">{service.fullDescription}</p>

              {service.deliverables?.length ? (
                <div className="bg-[#171717] rajvadi-border p-6 space-y-3">
                  <h2 className="font-serif text-xl text-[#F7F3E8]">What Is Included</h2>
                  {service.deliverables.map((d) => (
                    <div key={d} className="flex items-start gap-2.5 text-sm text-[#B6B0A5]">
                      <Check className="w-4 h-4 text-[#D4B46A] shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              ) : null}

              {service.featuredVideoId?.embedUrl ? (
                <div className="bg-[#171717] rajvadi-border p-4">
                  <p className="text-xs uppercase tracking-widest text-[#D4B46A] mb-3">
                    Film Example: {service.featuredVideoId.title}
                  </p>
                  <div className="aspect-video">
                    <iframe
                      src={service.featuredVideoId.embedUrl}
                      title={service.featuredVideoId.title}
                      className="w-full h-full"
                      allowFullScreen
                    />
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          <div className="mt-20">
            <h2 className="font-serif text-3xl text-[#F7F3E8] mb-6 text-center">
              Enquire About {service.title}
            </h2>
            <EnquiryForm defaultServices={[service.title]} source="service_page" />
          </div>
        </div>
      </div>
    </>
  );
}
