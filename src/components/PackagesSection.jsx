import React, { useState, useMemo } from 'react';
import {
  Star,
  Clock,
  MapPin,
  CheckCircle2,
  Bus,
  Building2,
  SlidersHorizontal,
  ArrowRight,
} from 'lucide-react';
import {
  PACKAGES,
  TRANSFER_ROUTES,
  BOUTIQUE_STAYS,
  formatINR,
} from '../data/travelData';

const CATEGORIES = ['All', 'Honeymoon', 'Adventure & Trek', 'Spiritual', 'Family', 'Weekend'];

export default function PackagesSection({
  activeServiceTab,
  setActiveServiceTab,
  searchFilterText,
  onClearSearchFilter,
  onViewPackage,
  onReservePackage,
  onReserveCustomService,
}) {
  const [region, setRegion] = useState('All');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('recommended');

  const filteredPackages = useMemo(() => {
    let list = PACKAGES.filter((pkg) => {
      const matchesRegion = region === 'All' || pkg.state === region;
      const matchesCategory = category === 'All' || pkg.category === category;
      const matchesQuery =
        !searchFilterText ||
        pkg.title.toLowerCase().includes(searchFilterText.toLowerCase()) ||
        pkg.destinationLabel.toLowerCase().includes(searchFilterText.toLowerCase()) ||
        pkg.state.toLowerCase().includes(searchFilterText.toLowerCase());
      return matchesRegion && matchesCategory && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.pricePerPerson - b.pricePerPerson);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.pricePerPerson - a.pricePerPerson);
    } else if (sortBy === 'duration') {
      list = [...list].sort((a, b) => a.nights - b.nights);
    }

    return list;
  }, [region, category, sortBy, searchFilterText]);

  return (
    <section id="packages" className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
      {/* Header matching reference "Get a good travel experience" */}
      <div className="text-center">
        <h2 className="text-3xl font-semibold tracking-[-0.025em] text-[#111315] sm:text-4xl lg:text-[42px]">
          Get a good travel experience
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-[#6B7280] sm:text-base">
          A great mountain trip isn&apos;t just about the places you check off, but the warmth,
          comfort, and stories you bring back home.
        </p>

        {/* Service Switcher: Tour Packages | Cab & Volvo | Boutique Stays */}
        <div className="mt-7 inline-flex flex-wrap justify-center gap-1.5 rounded-full bg-[#F4F5F7] p-1.5">
          {[
            { id: 'tour', label: 'Tour Packages' },
            { id: 'cab', label: 'Cab & Volvo Transfers' },
            { id: 'hotel', label: 'Boutique Stays' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveServiceTab(tab.id)}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition sm:text-sm ${
                activeServiceTab === tab.id
                  ? 'bg-[#111315] text-white shadow-sm'
                  : 'text-[#5E656E] hover:text-[#111315]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* TOUR PACKAGES VIEW */}
      {activeServiceTab === 'tour' && (
        <>
          {/* Filter Controls */}
          <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-[#E5E7EB] bg-[#FAFAFB] p-4 sm:p-5">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
              {/* Category Chips */}
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      category === cat
                        ? 'bg-[#111315] text-white'
                        : 'border border-[#E5E7EB] bg-white text-[#5E656E] hover:border-[#111315]/40'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* State & Sort Controls */}
              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  aria-label="Filter by state"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#111315] outline-none"
                >
                  <option value="All">Himachal &amp; Uttarakhand</option>
                  <option value="Himachal Pradesh">Himachal Pradesh</option>
                  <option value="Uttarakhand">Uttarakhand</option>
                </select>

                <div className="flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-3 py-1.5">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#6B7280]" />
                  <select
                    aria-label="Sort packages"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-transparent text-xs font-semibold text-[#111315] outline-none"
                  >
                    <option value="recommended">Recommended</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="duration">Shortest First</option>
                  </select>
                </div>
              </div>
            </div>

            {searchFilterText && (
              <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-2 text-xs text-[#111315] shadow-sm">
                <span>
                  Showing packages matching: <strong>&ldquo;{searchFilterText}&rdquo;</strong>
                </span>
                <button
                  type="button"
                  onClick={onClearSearchFilter}
                  className="font-semibold text-amber-700 underline underline-offset-2"
                >
                  Show all packages
                </button>
              </div>
            )}
          </div>

          {/* Packages Grid */}
          {filteredPackages.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-dashed border-[#D1D5DB] p-10 text-center">
              <p className="text-base font-semibold text-[#111315]">
                No exact package matched that filter combination.
              </p>
              <p className="mt-1 text-sm text-[#6B7280]">
                Reset filters or request a custom Himachal / Uttarakhand itinerary below.
              </p>
              <button
                type="button"
                onClick={() => {
                  setRegion('All');
                  setCategory('All');
                  onClearSearchFilter();
                }}
                className="mt-4 rounded-full bg-[#111315] px-5 py-2.5 text-xs font-semibold text-white"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPackages.map((pkg) => (
                <article
                  key={pkg.id}
                  className="group flex flex-col overflow-hidden rounded-[24px] border border-[#E5E7EB] bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15" />

                    <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between">
                      <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#111315] shadow-sm">
                        {pkg.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {pkg.rating} ({pkg.reviewsCount})
                      </span>
                    </div>

                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-xs font-medium text-white">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-amber-300" />
                        {pkg.state}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 backdrop-blur-md">
                        <Clock className="h-3 w-3" />
                        {pkg.duration}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                      {pkg.category} · Ex-{pkg.pickupCities[0].split(' ')[0]}
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold leading-snug text-[#111315]">
                      {pkg.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#6B7280]">
                      {pkg.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-[#F0F1F3] pt-3.5">
                      {pkg.highlights.slice(0, 3).map((hl) => (
                        <li
                          key={hl}
                          className="flex items-center gap-2 text-xs font-medium text-[#374151]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Footer Pricing & CTAs */}
                    <div className="mt-auto flex items-end justify-between gap-2 pt-5">
                      <div>
                        <span className="block text-[11px] text-[#9CA3AF] line-through">
                          {formatINR(pkg.originalPrice)}
                        </span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-xl font-bold text-[#111315]">
                            {formatINR(pkg.pricePerPerson)}
                          </span>
                          <span className="text-[11px] text-[#6B7280]">/person</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onViewPackage(pkg)}
                          className="rounded-full border border-[#D1D5DB] px-3.5 py-2 text-xs font-semibold text-[#111315] transition hover:border-[#111315] hover:bg-[#F8F9FA]"
                        >
                          Itinerary
                        </button>
                        <button
                          type="button"
                          onClick={() => onReservePackage(pkg)}
                          className="rounded-full bg-[#111315] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#23272B]"
                        >
                          Send Inquiry
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}

      {/* CAB & VOLVO TRANSFERS VIEW */}
      {activeServiceTab === 'cab' && (
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {TRANSFER_ROUTES.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-[24px] border border-[#E5E7EB] bg-white p-6 shadow-card"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F4F5F7] text-[#111315]">
                  <Bus className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#111315]">{item.route}</h3>
                <p className="mt-1 text-sm font-medium text-[#374151]">{item.vehicle}</p>
                <div className="mt-4 space-y-1.5 text-xs text-[#6B7280]">
                  <p>
                    <strong>Duration:</strong> {item.duration}
                  </p>
                  <p>
                    <strong>Boarding:</strong> {item.departure}
                  </p>
                  <p>Includes hill-experienced driver, toll &amp; state taxes.</p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#F0F1F3] pt-4">
                <div>
                  <span className="text-xl font-bold text-[#111315]">
                    {formatINR(item.price)}
                  </span>
                  <span className="ml-1 text-xs text-[#6B7280]">{item.unit}</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onReserveCustomService({
                      serviceType: 'Cab / Volvo Transfer',
                      title: `${item.route} (${item.vehicle})`,
                      unitPrice: item.price,
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-full bg-[#111315] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#23272B]"
                >
                  Send Inquiry <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* BOUTIQUE STAYS VIEW */}
      {activeServiceTab === 'hotel' && (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BOUTIQUE_STAYS.map((stay) => (
            <div
              key={stay.id}
              className="flex flex-col overflow-hidden rounded-[24px] border border-[#E5E7EB] bg-white shadow-card"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={stay.image}
                  alt={stay.name}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#111315]">
                  {stay.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#6B7280]">
                      <Building2 className="h-3.5 w-3.5" />
                      {stay.location}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#111315]">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {stay.rating}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-[#111315]">{stay.name}</h3>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#F0F1F3] pt-4">
                  <div>
                    <span className="text-xl font-bold text-[#111315]">
                      {formatINR(stay.price)}
                    </span>
                    <span className="ml-1 text-xs text-[#6B7280]">/night</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onReserveCustomService({
                        serviceType: 'Boutique Stay',
                        title: `${stay.name} — ${stay.location}`,
                        unitPrice: stay.price,
                      })
                    }
                    className="rounded-full bg-[#111315] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#23272B]"
                  >
                    Send Inquiry
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
