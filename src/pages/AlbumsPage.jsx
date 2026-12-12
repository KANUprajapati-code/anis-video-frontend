import React, { useEffect, useState } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { api, resolveMediaUrl } from '../utils/api';
import SeoHead from '../components/seo/SeoHead';
import SectionHeading from '../components/common/SectionHeading';
import ThreeAlbumViewer from '../components/three/ThreeAlbumViewer';
import EditorialPlaceholder from '../components/common/EditorialPlaceholder';
import EnquiryForm from '../components/common/EnquiryForm';

const ALBUM_CATEGORIES = [
  'All',
  'Luxury Wedding Albums',
  'Traditional Albums',
  'Premium Leather Albums',
  'Acrylic Cover Albums',
  'Couple Photo Books',
  'Family Albums',
  'Wedding Frames',
];

const DESIGN_STEPS = [
  { step: '01', title: 'Ritual Sequencing', text: 'Your photographs are curated in chronological Gujarati celebration order.' },
  { step: '02', title: 'Editorial Layout Proofing', text: 'Clean uncrowded spreads reviewed with your family before printing.' },
  { step: '03', title: 'Cover & Finish Selection', text: 'Choose leather, acrylic, royal velvet, or linen cover presentation.' },
  { step: '04', title: 'Archival Craft & Delivery', text: 'Colour-calibrated archival binding delivered in protective keepsake boxes.' },
];

export default function AlbumsPage() {
  const [activeCat, setActiveCat] = useState('All');
  const [albums, setAlbums] = useState([]);
  const [preset, setPreset] = useState('leather');
  const [isOpen3D, setIsOpen3D] = useState(false);

  useEffect(() => {
    api
      .get('/public/albums', { params: { category: activeCat } })
      .then((res) => setAlbums(res.data.albums || []))
      .catch(() => setAlbums([]));
  }, [activeCat]);

  return (
    <>
      <SeoHead
        title="Luxury Wedding Albums & Prints | Rajvadi Anish Sinh Gujarat"
        description="Handcrafted luxury wedding albums, traditional albums, premium leather albums, acrylic covers, couple photo books, family albums, and wedding frames."
        canonicalPath="/albums"
      />

      <div className="pt-28 pb-24 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Heirloom Editions"
            title="Wedding Albums & Fine Prints"
            subtitle="Explore our handcrafted album styles in interactive 3D and request a bespoke album consultation tailored to your wedding story."
          />

          {/* Interactive 3D Showcase */}
          <div className="mt-14 bg-[#171717] rajvadi-border p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 bg-[#0B0B0B] rajvadi-border p-4">
              <ThreeAlbumViewer
                materialPreset={preset}
                isOpen={isOpen3D}
                coverPhotoUrl={resolveMediaUrl(
                  albums[0]?.coverImage?.url || '/uploads/public/demo/indian-bride-groom.jpg'
                )}
                leftSpreadUrl={resolveMediaUrl(
                  albums[0]?.sampleSpreads?.[0]?.url || '/uploads/public/demo/haldi-ceremony.jpg'
                )}
                rightSpreadUrl={resolveMediaUrl(
                  albums[0]?.sampleSpreads?.[1]?.url || '/uploads/public/demo/gujarati-kanyadaan.jpg'
                )}
                className="w-full h-80 sm:h-96"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'leather', label: 'Premium Leather' },
                    { id: 'acrylic', label: 'Acrylic Cover' },
                    { id: 'velvet', label: 'Royal Maroon' },
                    { id: 'linen', label: 'Heritage Linen' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPreset(m.id)}
                      className={`px-3 py-1.5 text-[11px] uppercase tracking-wider border transition ${
                        preset === m.id
                          ? 'bg-[#D4B46A] text-[#0B0B0B] border-[#D4B46A] font-semibold'
                          : 'border-white/15 text-[#B6B0A5]'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen3D((v) => !v)}
                  className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#D4B46A] text-xs text-[#D4B46A] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
                >
                  <BookOpen className="w-3.5 h-3.5" /> {isOpen3D ? 'Close Album' : 'Open 3D Spread'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs uppercase tracking-[0.22em] text-[#D4B46A] inline-flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> Album Design Process
              </p>
              <h2 className="font-serif text-3xl text-[#F7F3E8]">Crafted For Generations</h2>
              <div className="space-y-4">
                {DESIGN_STEPS.map((s) => (
                  <div key={s.step} className="flex gap-4 border-b border-white/10 pb-3">
                    <span className="font-serif text-xl text-[#D4B46A]">{s.step}</span>
                    <div>
                      <p className="text-sm font-medium text-[#F7F3E8]">{s.title}</p>
                      <p className="text-xs text-[#B6B0A5] mt-0.5">{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Category Filters */}
          <div className="mt-16 flex flex-wrap justify-center gap-2">
            {ALBUM_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCat(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.16em] border transition ${
                  activeCat === cat
                    ? 'bg-[#D4B46A] text-[#0B0B0B] border-[#D4B46A] font-semibold'
                    : 'bg-[#171717] text-[#B6B0A5] border-white/10 hover:border-[#D4B46A]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Albums Grid */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {albums.map((alb) => (
              <div key={alb._id} className="bg-[#171717] rajvadi-border overflow-hidden flex flex-col">
                <div className="aspect-[4/3] bg-[#0B0B0B] overflow-hidden">
                  {alb.coverImage?.url ? (
                    <img
                      src={resolveMediaUrl(alb.coverImage.url)}
                      alt={alb.coverImage.alt || alb.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <EditorialPlaceholder label={alb.title} sublabel={alb.category} aspect="aspect-[4/3]" />
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4B46A]">{alb.category}</p>
                    <h3 className="font-serif text-2xl text-[#F7F3E8] mt-1">{alb.title}</h3>
                    <p className="text-sm text-[#B6B0A5] mt-2 leading-relaxed">{alb.description}</p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-white/10 text-xs text-[#F7F3E8]/80">
                    Finish: {alb.coverStyle}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Custom Album Enquiry */}
          <div className="mt-20">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#F7F3E8] text-center mb-3">
              Request Custom Album Design
            </h2>
            <p className="text-sm text-[#B6B0A5] text-center max-w-xl mx-auto mb-8">
              Looking for bespoke couple photo books, parent albums, or fine-art frames? Share your preferences below.
            </p>
            <EnquiryForm
              defaultServices={['Wedding Albums & Prints']}
              defaultMessage="Custom Wedding Album & Prints enquiry."
              source="album_enquiry"
            />
          </div>
        </div>
      </div>
    </>
  );
}
