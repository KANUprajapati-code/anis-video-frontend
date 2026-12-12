import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import SeoHead from '../components/seo/SeoHead';
import SectionHeading from '../components/common/SectionHeading';
import EditorialPlaceholder from '../components/common/EditorialPlaceholder';
import { useSiteData } from '../context/SiteContext';
import { resolveMediaUrl } from '../utils/api';

export default function ServicesPage() {
  const { services } = useSiteData();

  return (
    <>
      <SeoHead
        title="Wedding Photography & Film Services in Gujarat | Rajvadi Anish Sinh"
        description="Explore confirmed wedding photography, candid storytelling, cinematic films, pre-wedding shoots, Haldi & Mehndi, drone coverage, and destination weddings in Gujarat."
        canonicalPath="/services"
      />

      <div className="pt-28 pb-24 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Confirmed Offerings"
            title="Wedding Photography & Cinema Services"
            subtitle="Every service below is tailored to honor Indian and Gujarati wedding traditions—from intimate family rituals to grand destination celebrations."
          />

          <div className="mt-16 space-y-12">
            {services.map((service, index) => (
              <div
                key={service._id || service.slug}
                className="bg-[#171717] rajvadi-border grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
              >
                <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  {service.coverImage?.url ? (
                    <img
                      src={resolveMediaUrl(service.coverImage.url)}
                      alt={service.coverImage.alt || service.title}
                      loading="lazy"
                      className="w-full h-full min-h-[280px] object-cover"
                    />
                  ) : (
                    <EditorialPlaceholder
                      label={service.title}
                      sublabel="Upload Service Photo in Admin"
                      aspect="h-full min-h-[280px]"
                    />
                  )}
                </div>

                <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-serif text-2xl text-[#D4B46A]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {service.gujaratiSubtitle ? (
                        <span className="text-xs text-[#D4B46A]/90">{service.gujaratiSubtitle}</span>
                      ) : null}
                    </div>
                    <h2 className="font-serif text-3xl sm:text-4xl text-[#F7F3E8]">{service.title}</h2>
                    <p className="mt-4 text-sm sm:text-base text-[#B6B0A5] leading-relaxed">
                      {service.fullDescription || service.shortDescription}
                    </p>

                    {service.deliverables?.length ? (
                      <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-[#F7F3E8]/90">
                            <Check className="w-4 h-4 text-[#D4B46A] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-4">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 px-6 py-3 border border-[#D4B46A] text-xs uppercase tracking-[0.2em] text-[#F7F3E8] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
                    >
                      Explore Details <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#F7F3E8] transition"
                    >
                      Enquire for {service.title.split(' ')[0]}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
