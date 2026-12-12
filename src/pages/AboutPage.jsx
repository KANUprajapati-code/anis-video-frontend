import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MapPin, ArrowRight } from 'lucide-react';
import SeoHead from '../components/seo/SeoHead';
import SectionHeading from '../components/common/SectionHeading';
import ThreeGujaratOrbit from '../components/three/ThreeGujaratOrbit';
import { useSiteData } from '../context/SiteContext';
import { resolveMediaUrl } from '../utils/api';

export default function AboutPage() {
  const { settings } = useSiteData();
  const about = settings?.about || {};
  const contact = settings?.contact || {};
  const social = settings?.social || {};

  return (
    <>
      <SeoHead
        title={`About ${settings?.brandName || 'Rajvadi Anish Sinh'} | Gujarati Wedding Photographer`}
        description={about.brandStory}
        canonicalPath="/about"
      />

      <div className="pt-28 pb-20 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="About the Studio"
            title={about.headline || 'Rooted in Gujarat’s Royal Heritage'}
            subtitle={`Led by ${about.photographerName || 'Anish Sinh'} • Collaborating with ${
              settings?.brandSecondaryHandle || 'JV Anish Photography (@jay_video__81)'
            }`}
          />

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              {about.portraitUrl ? (
                <div className="rajvadi-border p-3 bg-[#171717]">
                  <img
                    src={resolveMediaUrl(about.portraitUrl)}
                    alt={about.photographerName || 'Anish Sinh'}
                    className="w-full aspect-[4/5] object-cover"
                  />
                </div>
              ) : (
                <div className="rajvadi-border bg-[#171717] p-6">
                  <ThreeGujaratOrbit className="w-full h-80" />
                  <p className="text-center text-xs uppercase tracking-[0.22em] text-[#D4B46A] mt-2">
                    Serving Gujarat &amp; Pan-India Destinations
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <h3 className="font-serif text-2xl text-[#D4B46A] mb-2">Brand Story</h3>
                <p className="text-sm sm:text-base text-[#B6B0A5] leading-relaxed">{about.brandStory}</p>
              </div>
              <div>
                <h3 className="font-serif text-2xl text-[#D4B46A] mb-2">Photography Philosophy</h3>
                <p className="text-sm sm:text-base text-[#B6B0A5] leading-relaxed">{about.philosophy}</p>
              </div>
              <div>
                <h3 className="font-serif text-2xl text-[#D4B46A] mb-2">Creative Approach</h3>
                <p className="text-sm sm:text-base text-[#B6B0A5] leading-relaxed">{about.creativeApproach}</p>
              </div>
              <div>
                <h3 className="font-serif text-2xl text-[#D4B46A] mb-2">Team &amp; Coverage</h3>
                <p className="text-sm sm:text-base text-[#B6B0A5] leading-relaxed">{about.teamInformation}</p>
                {about.experienceNote ? (
                  <p className="mt-3 text-sm text-[#F7F3E8] border-l-2 border-[#D4B46A] pl-4">
                    {about.experienceNote}
                  </p>
                ) : null}
              </div>

              <div className="pt-2 flex flex-wrap gap-2">
                {(contact.servedLocations || []).map((city) => (
                  <span
                    key={city}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#171717] border border-[#D4B46A]/25 text-xs text-[#F7F3E8]"
                  >
                    <MapPin className="w-3 h-3 text-[#D4B46A]" /> {city}
                  </span>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#F7F3E8] transition"
                >
                  Book Consultation <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={social.instagramUrl || 'https://www.instagram.com/rajvadi__anish_sinh__81/'}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/20 text-xs uppercase tracking-[0.2em] text-[#F7F3E8] hover:border-[#D4B46A] transition"
                >
                  <Instagram className="w-4 h-4 text-[#D4B46A]" /> {social.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
