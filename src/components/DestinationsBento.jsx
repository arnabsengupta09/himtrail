import React, { useState } from 'react';
import { MapPin, ArrowUpRight, Sparkles } from 'lucide-react';
import { DESTINATIONS, formatINR } from '../data/travelData';

export default function DestinationsBento({ onSelectDestination }) {
  const [regionFilter, setRegionFilter] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const filtered = DESTINATIONS.filter((d) =>
    regionFilter === 'All' ? true : d.state === regionFilter
  );

  const visibleDestinations = showAll ? filtered : filtered.slice(0, 5);

  // Reference-inspired Bento spans for first 5 cards when showing All/default
  const getBentoClass = (idx, item) => {
    if (!showAll && regionFilter === 'All') {
      if (idx === 0) return 'md:col-span-5 h-[260px] sm:h-[300px]';
      if (idx === 1) return 'md:col-span-7 h-[260px] sm:h-[300px]';
      if (idx === 2) return 'md:col-span-12 h-[250px] sm:h-[310px]';
      if (idx === 3) return 'md:col-span-6 h-[260px] sm:h-[300px]';
      if (idx === 4) return 'md:col-span-6 h-[260px] sm:h-[300px]';
    }
    return `${item.bentoSpan || 'md:col-span-6'} h-[250px] sm:h-[280px]`;
  };

  return (
    <section id="destinations" className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 sm:py-20">
      <div className="text-center">
        <h2 className="text-3xl font-semibold tracking-[-0.025em] text-[#111315] sm:text-4xl lg:text-[42px]">
          Experience Our Destination
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#6B7280] sm:text-base">
          Explore our handpicked valleys, sacred rivers, and alpine passes across Himachal Pradesh
          and Uttarakhand. Click any destination to view packages &amp; send an inquiry.
        </p>

        {/* Region Filter Pills */}
        <div className="mt-6 inline-flex flex-wrap justify-center gap-2 rounded-full bg-[#F4F5F7] p-1.5">
          {['All', 'Himachal Pradesh', 'Uttarakhand'].map((region) => (
            <button
              key={region}
              type="button"
              onClick={() => setRegionFilter(region)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                regionFilter === region
                  ? 'bg-[#111315] text-white shadow-sm'
                  : 'text-[#5E656E] hover:text-[#111315]'
              }`}
            >
              {region}
            </button>
          ))}
        </div>
      </div>

      {/* Asymmetric Bento Gallery */}
      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
        {visibleDestinations.map((dest, idx) => (
          <button
            key={dest.id}
            type="button"
            onClick={() => onSelectDestination(dest)}
            className={`group relative w-full overflow-hidden rounded-[22px] text-left shadow-card transition-transform duration-300 hover:-translate-y-1 sm:rounded-[26px] ${getBentoClass(
              idx,
              dest
            )}`}
          >
            <img
              src={dest.image}
              alt={dest.name}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/5" />

            {/* Top Badges */}
            <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                <Sparkles className="h-3 w-3 text-amber-300" />
                {dest.duration} · {dest.bestTime}
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#111315] opacity-90 transition group-hover:scale-110 group-hover:bg-white">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            {/* Bottom Info */}
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
              <div>
                <h3 className="text-lg font-semibold text-white sm:text-2xl">{dest.name}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-white/80 sm:text-sm">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                  <span>{dest.state}</span>
                </p>
              </div>
              <div className="shrink-0 text-right">
                <span className="block text-[10px] uppercase tracking-wider text-white/70">
                  From
                </span>
                <span className="text-sm font-bold text-white sm:text-base">
                  {formatINR(dest.priceFrom)}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Expand / Collapse All 10 Locations */}
      {filtered.length > 5 && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-[#D1D5DB] bg-white px-6 py-3 text-sm font-semibold text-[#111315] transition hover:border-[#111315] hover:bg-[#F8F9FA]"
          >
            {showAll ? 'Show Featured 5' : `Explore All ${filtered.length} Locations`}
          </button>
        </div>
      )}
    </section>
  );
}
