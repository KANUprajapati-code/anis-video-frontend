import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { resolveMediaUrl } from '../../utils/api';

/**
 * Interactive Coverflow Carousel inspired by luxury editorial portfolios.
 */
export default function OfferingsCoverflow({ services = [] }) {
  const items = services.slice(0, 7);
  const [activeIndex, setActiveIndex] = useState(Math.min(2, Math.max(0, items.length - 1)));

  if (!items.length) return null;

  const prev = () => setActiveIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setActiveIndex((i) => (i + 1) % items.length);

  return (
    <div className="relative mt-12">
      <div className="relative h-[430px] sm:h-[470px] flex items-center justify-center overflow-hidden">
        {items.map((service, idx) => {
          let offset = idx - activeIndex;
          if (offset > Math.floor(items.length / 2)) offset -= items.length;
          if (offset < -Math.floor(items.length / 2)) offset += items.length;

          const abs = Math.abs(offset);
          if (abs > 2) return null;

          const scale = offset === 0 ? 1 : abs === 1 ? 0.82 : 0.66;
          const opacity = offset === 0 ? 1 : abs === 1 ? 0.65 : 0.35;
          const translateX = offset * 240;
          const zIndex = 30 - abs * 10;

          return (
            <div
              key={service._id || service.slug}
              onClick={() => (offset === 0 ? null : setActiveIndex(idx))}
              style={{
                transform: `translateX(${translateX}px) scale(${scale})`,
                opacity,
                zIndex,
              }}
              className={`absolute w-[270px] sm:w-[320px] h-[390px] sm:h-[430px] rounded-xl overflow-hidden transition-all duration-500 ease-out cursor-pointer ${
                offset === 0
                  ? 'border-2 border-[#D4B46A] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9)]'
                  : 'border border-white/15'
              }`}
            >
              {service.coverImage?.url ? (
                <img
                  src={resolveMediaUrl(service.coverImage.url)}
                  alt={service.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-[#171717]" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent" />

              <div className="absolute bottom-0 inset-x-0 p-6 text-left">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#D4B46A]">
                  {String(idx + 1).padStart(2, '0')} • Service
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-white mt-1 leading-tight">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs text-[#F7F3E8]/80 line-clamp-2">{service.shortDescription}</p>
                {offset === 0 ? (
                  <Link
                    to={`/services/${service.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#D4B46A] hover:text-white transition"
                  >
                    Explore Service <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ) : null}
              </div>
            </div>
          );
        })}

        {/* Circular Prev / Next Controls */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous offering"
          className="absolute left-2 sm:left-6 z-40 w-11 h-11 rounded-full bg-[#F7F3E8] text-[#0B0B0B] flex items-center justify-center shadow-lg hover:bg-[#D4B46A] transition"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next offering"
          className="absolute right-2 sm:right-6 z-40 w-11 h-11 rounded-full bg-[#F7F3E8] text-[#0B0B0B] flex items-center justify-center shadow-lg hover:bg-[#D4B46A] transition"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="mt-4 flex items-center justify-center gap-2">
        {items.map((item, idx) => (
          <button
            key={item.slug || idx}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Select ${item.title}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === activeIndex ? 'w-7 bg-[#D4B46A]' : 'w-2 bg-white/25 hover:bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
