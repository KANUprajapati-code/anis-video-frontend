import React, { useState } from 'react';
import { Check, SlidersHorizontal } from 'lucide-react';
import { useSiteData } from '../context/SiteContext';
import SeoHead from '../components/seo/SeoHead';
import SectionHeading from '../components/common/SectionHeading';
import EnquiryForm from '../components/common/EnquiryForm';

const CONFIG_EVENTS = ['Engagement / Gol Dhana', 'Haldi / Pithi', 'Mehndi', 'Garba / Sangeet', 'Wedding Mandap', 'Reception', 'Pre-Wedding Shoot'];
const CONFIG_DELIVERABLES = [
  'Traditional Wedding Photography',
  'Candid Wedding Photography',
  'Cinematic Wedding Films',
  'Drone Wedding Coverage',
  'Wedding Albums & Prints',
];

export default function PackagesPage() {
  const { settings } = useSiteData();
  const packages = settings?.packages || [];

  const [selectedPackage, setSelectedPackage] = useState('Custom Wedding Package');
  const [chosenEvents, setChosenEvents] = useState(['Haldi / Pithi', 'Garba / Sangeet', 'Wedding Mandap']);
  const [chosenServices, setChosenServices] = useState([
    'Traditional Wedding Photography',
    'Candid Wedding Photography',
    'Cinematic Wedding Films',
  ]);
  const [coverageSide, setCoverageSide] = useState('Both Sides (Bride & Groom)');

  const toggleItem = (list, setList, value) => {
    setList(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const generatedSummary = `Interested in: ${selectedPackage}\nCoverage Side: ${coverageSide}\nEvents (${chosenEvents.length}): ${chosenEvents.join(', ')}`;

  return (
    <>
      <SeoHead
        title="Wedding Photography Packages & Custom Quote | Rajvadi Anish Sinh"
        description="Enquiry-based wedding photography packages for Gujarati and destination weddings—Essential, Premium, Luxury, Destination, and Custom Wedding Packages."
        canonicalPath="/packages"
      />

      <div className="pt-28 pb-24 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Enquiry-Based Investment"
            title="Wedding Photography Packages"
            subtitle="Every Indian wedding is unique in rituals, crew days, and album choices. Select a starting framework below to request your tailored quotation."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div
                key={pkg._id || pkg.slug}
                className={`p-8 flex flex-col justify-between transition ${
                  pkg.isHighlighted
                    ? 'bg-[#171717] border-2 border-[#D4B46A]'
                    : 'bg-[#171717] rajvadi-border'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#D4B46A]">
                      Custom Quotation
                    </span>
                    {pkg.isHighlighted ? (
                      <span className="px-2.5 py-0.5 bg-[#D4B46A] text-[#0B0B0B] text-[10px] uppercase tracking-widest font-semibold">
                        Most Requested
                      </span>
                    ) : null}
                  </div>
                  <h2 className="mt-3 font-serif text-3xl text-[#F7F3E8]">{pkg.name}</h2>
                  {pkg.tagline ? <p className="mt-2 text-xs text-[#D4B46A]/90">{pkg.tagline}</p> : null}
                  {pkg.idealFor ? <p className="mt-2 text-xs text-[#B6B0A5]">{pkg.idealFor}</p> : null}

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                    {(pkg.inclusions || []).map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5 text-sm text-[#F7F3E8]/90">
                        <Check className="w-4 h-4 text-[#D4B46A] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#quote-builder"
                  onClick={() => setSelectedPackage(pkg.name)}
                  className="mt-8 block text-center py-3.5 border border-[#D4B46A] text-xs uppercase tracking-[0.2em] text-[#F7F3E8] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
                >
                  Request Custom Quote
                </a>
              </div>
            ))}
          </div>

          {/* Interactive Quote Configurator */}
          <div id="quote-builder" className="mt-20 bg-[#171717] rajvadi-border p-6 sm:p-10 space-y-8">
            <div className="flex items-center gap-3 border-b border-white/10 pb-5">
              <SlidersHorizontal className="w-5 h-5 text-[#D4B46A]" />
              <div>
                <h2 className="font-serif text-3xl text-[#F7F3E8]">Build Your Custom Coverage Plan</h2>
                <p className="text-xs text-[#B6B0A5] mt-0.5">
                  Configure your Gujarati wedding events and deliverables—your selections flow directly into the quotation request below.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-xs uppercase tracking-[0.18em] text-[#D4B46A] mb-3">
                  1. Select Package Starting Tier
                </label>
                <div className="flex flex-wrap gap-2">
                  {(packages.length
                    ? packages.map((p) => p.name)
                    : ['Essential Wedding Package', 'Premium Wedding Package', 'Luxury Wedding Package', 'Destination Wedding Package', 'Custom Wedding Package']
                  ).map((name) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setSelectedPackage(name)}
                      className={`px-3.5 py-2 text-xs border transition ${
                        selectedPackage === name
                          ? 'bg-[#D4B46A] text-[#0B0B0B] border-[#D4B46A] font-semibold'
                          : 'bg-[#0B0B0B] text-[#B6B0A5] border-white/15'
                      }`}
                    >
                      {name}
                    </button>
                  ))}
                </div>

                <label className="block text-xs uppercase tracking-[0.18em] text-[#D4B46A] mt-6 mb-3">
                  2. Side Coverage
                </label>
                <div className="flex flex-wrap gap-2">
                  {['Single Side (Bride or Groom)', 'Both Sides (Bride & Groom)'].map((side) => (
                    <button
                      key={side}
                      type="button"
                      onClick={() => setCoverageSide(side)}
                      className={`px-3.5 py-2 text-xs border transition ${
                        coverageSide === side
                          ? 'bg-[#D4B46A] text-[#0B0B0B] border-[#D4B46A] font-semibold'
                          : 'bg-[#0B0B0B] text-[#B6B0A5] border-white/15'
                      }`}
                    >
                      {side}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.18em] text-[#D4B46A] mb-3">
                  3. Celebrations &amp; Rituals to Cover
                </label>
                <div className="flex flex-wrap gap-2">
                  {CONFIG_EVENTS.map((evt) => (
                    <button
                      key={evt}
                      type="button"
                      onClick={() => toggleItem(chosenEvents, setChosenEvents, evt)}
                      className={`px-3 py-1.5 text-xs border transition ${
                        chosenEvents.includes(evt)
                          ? 'bg-[#D4B46A] text-[#0B0B0B] border-[#D4B46A] font-semibold'
                          : 'bg-[#0B0B0B] text-[#B6B0A5] border-white/15'
                      }`}
                    >
                      {evt}
                    </button>
                  ))}
                </div>

                <label className="block text-xs uppercase tracking-[0.18em] text-[#D4B46A] mt-6 mb-3">
                  4. Primary Crew &amp; Deliverables
                </label>
                <div className="flex flex-wrap gap-2">
                  {CONFIG_DELIVERABLES.map((deliv) => (
                    <button
                      key={deliv}
                      type="button"
                      onClick={() => toggleItem(chosenServices, setChosenServices, deliv)}
                      className={`px-3 py-1.5 text-xs border transition ${
                        chosenServices.includes(deliv)
                          ? 'bg-[#D4B46A] text-[#0B0B0B] border-[#D4B46A] font-semibold'
                          : 'bg-[#0B0B0B] text-[#B6B0A5] border-white/15'
                      }`}
                    >
                      {deliv}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <EnquiryForm
              key={`${selectedPackage}-${chosenServices.join(',')}-${chosenEvents.length}`}
              defaultServices={chosenServices}
              defaultMessage={generatedSummary}
              source="package_quote"
            />
          </div>
        </div>
      </div>
    </>
  );
}
