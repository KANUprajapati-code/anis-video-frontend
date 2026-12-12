import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import SeoHead from '../components/seo/SeoHead';
import SectionHeading from '../components/common/SectionHeading';
import EnquiryForm from '../components/common/EnquiryForm';
import ThreeGujaratOrbit from '../components/three/ThreeGujaratOrbit';

const SEO_PAGE_CONTENT = {
  gujarat: {
    path: '/wedding-photographer-gujarat',
    title: 'Wedding Photographer in Gujarat | Rajvadi Anish Sinh',
    metaDesc:
      'Premium Gujarati wedding photography, candid storytelling, cinematic wedding films, and bespoke albums across Ahmedabad, Kutch, Vadodara, Surat, and Rajkot.',
    eyebrow: 'Gujarat Wedding Specialists',
    heading: 'Wedding Photographer & Cinematographer in Gujarat',
    body: 'From heritage havelis in Ahmedabad and palace venues in Vadodara to the White Rann of Kutch and royal celebrations across Saurashtra and Surat, Rajvadi Anish Sinh documents Gujarati weddings with deep cultural reverence and cinematic craft.',
    highlights: [
      'Traditional Gujarati Rituals: Ganesh Sthapana, Mandap Muhurat, Pithi, Hast Milap & Vidai',
      'Candid Emotional Storytelling & Editorial Couple Portraits',
      'Gimbal-Stabilised Cinematic Wedding Films & Drone Coverage',
      'Private Client Gallery Delivery & Heirloom Wedding Albums',
    ],
  },
  ahmedabad: {
    path: '/wedding-photographer-ahmedabad',
    title: 'Wedding Photographer in Ahmedabad | Rajvadi Anish Sinh',
    metaDesc:
      'Hire Rajvadi Anish Sinh for luxury wedding photography, pre-wedding shoots around stepwells & heritage venues, and cinematic wedding films in Ahmedabad, Gujarat.',
    eyebrow: 'Ahmedabad & Gandhinagar',
    heading: 'Wedding Photographer in Ahmedabad',
    body: 'Capturing grand Ahmedabad club weddings, heritage pol celebrations, and scenic stepwell pre-wedding shoots across Ahmedabad and Gandhinagar with refined dark-editorial tones and vibrant ceremonial warmth.',
    highlights: [
      'Heritage Stepwell & Architectural Pre-Wedding Sessions',
      'Full Multi-Day Mandap, Garba & Reception Coverage',
      'Both-Side & Single-Side Dedicated Photography Units',
      'Enquiry-Based Customised Coverage Proposals',
    ],
  },
  gujarati: {
    path: '/gujarati-wedding-photography',
    title: 'Gujarati Wedding Photography & Traditional Cinema | Rajvadi Anish Sinh',
    metaDesc:
      'Authentic Gujarati wedding photography preserving Gol Dhana, Pithi, Mehndi, Mandap Muhurat, Kanyadaan, Hast Milap, and Saat Phera with royal Rajwadi artistry.',
    eyebrow: 'ગુજરાતી લગ્ન પરંપરા',
    heading: 'Authentic Gujarati Wedding Photography',
    body: 'Every Gujarati wedding carries centuries of blessings, laughter, and sacred tradition. We understand the exact timing of Jaan arrival, Ponkvu, Varmala, Kanyadaan, Hast Milap, and Mangalphera so no meaningful family moment is ever missed.',
    highlights: [
      'Deep Familiarity With Gujarati & Rajwadi Wedding Customs',
      'Vibrant Sunlit Pithi/Haldi & Garba Night Coverage',
      'Respectful Elder & Family Group Portraiture',
      'Curated Chronological Wedding Albums',
    ],
  },
  kutch: {
    path: '/destination-wedding-kutch',
    title: 'Destination & Pre-Wedding Photographer in Kutch & India | Rajvadi Anish Sinh',
    metaDesc:
      'Destination wedding photography and pre-wedding shoots in Kutch, White Rann, Mandvi, Udaipur, and across India by Rajvadi Anish Sinh.',
    eyebrow: 'Kutch & Destination Weddings',
    heading: 'Destination & Kutch Pre-Wedding Photography',
    body: 'Whether framing royal silhouettes against the vast White Rann of Kutch, coastal sunsets at Mandvi, or palace courtyards in Udaipur, our travel-ready team orchestrates seamless photography, drone cinema, and styling guidance.',
    highlights: [
      'Kutch White Rann & Heritage Fort Pre-Wedding Shoots',
      'Aerial 4K Drone Cinematography Over Expansive Venues',
      'Multi-Day Destination Crew Logistics Across India',
      'Private Password-Protected Cloud Gallery for Outstation Guests',
    ],
  },
};

export default function LocalSeoPage({ variant = 'gujarat' }) {
  const data = SEO_PAGE_CONTENT[variant] || SEO_PAGE_CONTENT.gujarat;

  return (
    <>
      <SeoHead title={data.title} description={data.metaDesc} canonicalPath={data.path} />

      <div className="pt-28 pb-24 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading as="h1" eyebrow={data.eyebrow} title={data.heading} subtitle={data.body} />

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 bg-[#171717] rajvadi-border p-6">
              <ThreeGujaratOrbit className="w-full h-72" />
              <p className="text-center text-xs uppercase tracking-[0.2em] text-[#D4B46A] mt-2">
                Gujarat &amp; Pan-India Wedding Coverage
              </p>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-serif text-3xl text-[#F7F3E8]">What Sets Our Coverage Apart</h2>
              <ul className="space-y-3">
                {data.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm text-[#B6B0A5] bg-[#171717] p-4 rajvadi-border">
                    <MapPin className="w-4 h-4 text-[#D4B46A] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-[#D4B46A] text-xs uppercase tracking-[0.2em] text-[#F7F3E8] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
                >
                  Explore Portfolio <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/packages"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#F7F3E8] transition"
                >
                  Build Coverage Plan
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-20">
            <h2 className="font-serif text-3xl text-[#F7F3E8] text-center mb-8">
              Check Availability &amp; Request Quote
            </h2>
            <EnquiryForm />
          </div>
        </div>
      </div>
    </>
  );
}
