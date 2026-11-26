import React, { useState } from 'react';
import {
  X,
  MapPin,
  Clock,
  Star,
  CheckCircle2,
  XCircle,
  Calendar,
  ShieldCheck,
} from 'lucide-react';
import { formatINR } from '../data/travelData';

const HOTEL_TIERS = [
  { id: 'standard', label: 'Standard Comfort', delta: 0, note: 'Clean 3-star mountain stays' },
  { id: 'deluxe', label: 'Deluxe Valley View', delta: 2500, note: '4-star cottages + balcony' },
  { id: 'luxury', label: 'Luxury Boutique', delta: 6000, note: 'Heated chalets & spa resorts' },
];

export default function PackageModal({ pkg, onClose, onProceedToBook }) {
  const [selectedTier, setSelectedTier] = useState(HOTEL_TIERS[0]);
  const [selectedPickup, setSelectedPickup] = useState(pkg.pickupCities[0]);
  const [guests, setGuests] = useState(2);
  const [activeTab, setActiveTab] = useState('itinerary');

  const perPersonPrice = pkg.pricePerPerson + selectedTier.delta;
  const totalPrice = perPersonPrice * guests;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm sm:p-6">
      <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[26px] bg-white shadow-2xl">
        {/* Header Hero Banner */}
        <div className="relative h-52 shrink-0 sm:h-64">
          <img src={pkg.image} alt={pkg.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#111315] shadow-md transition hover:bg-white"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="absolute bottom-5 left-5 right-5 text-white sm:left-7 sm:right-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/85">
              <span className="rounded-full bg-amber-400 px-2.5 py-0.5 font-bold text-[#111315]">
                {pkg.badge}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-amber-300" />
                {pkg.state}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {pkg.duration}
              </span>
              <span className="inline-flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {pkg.rating} ({pkg.reviewsCount} reviews)
              </span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{pkg.title}</h2>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
          {/* Left: Itinerary & Inclusions */}
          <div className="p-5 sm:p-7 lg:col-span-7">
            <p className="text-sm leading-relaxed text-[#4B5563]">{pkg.summary}</p>

            {/* Inner Tabs */}
            <div className="mt-5 flex gap-2 border-b border-[#E5E7EB]">
              {[
                { id: 'itinerary', label: 'Day-by-Day Itinerary' },
                { id: 'inclusions', label: 'Inclusions & Exclusions' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`border-b-2 pb-2.5 text-xs font-semibold transition sm:text-sm ${
                    activeTab === t.id
                      ? 'border-[#111315] text-[#111315]'
                      : 'border-transparent text-[#6B7280] hover:text-[#111315]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {activeTab === 'itinerary' ? (
              <div className="mt-5 space-y-4">
                {pkg.itinerary.map((step) => (
                  <div
                    key={step.day}
                    className="relative rounded-2xl border border-[#E5E7EB] bg-[#FAFAFB] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#111315] px-2.5 py-0.5 text-[11px] font-bold text-white">
                        Day {step.day}
                      </span>
                      <span className="text-[11px] font-medium text-[#6B7280]">
                        Stay: {step.stay} · Meals: {step.meals}
                      </span>
                    </div>
                    <h4 className="mt-2 text-sm font-bold text-[#111315]">{step.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#5E656E]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-5 space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-[#111315]">What&apos;s Included</h4>
                  <ul className="mt-3 space-y-2">
                    {pkg.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5 text-xs text-[#374151]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#111315]">Exclusions</h4>
                  <ul className="mt-3 space-y-2">
                    {pkg.exclusions.map((exc) => (
                      <li key={exc} className="flex items-start gap-2.5 text-xs text-[#6B7280]">
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Right: Live Price Customizer */}
          <div className="border-t border-[#E5E7EB] bg-[#F8F9FA] p-5 sm:p-7 lg:col-span-5 lg:border-l lg:border-t-0">
            <h3 className="text-base font-bold text-[#111315]">Customize &amp; Lock Price</h3>

            {/* Pickup City */}
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold text-[#374151]">
                Pickup Hub
              </label>
              <select
                value={selectedPickup}
                onChange={(e) => setSelectedPickup(e.target.value)}
                className="w-full rounded-xl border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#111315] outline-none"
              >
                {pkg.pickupCities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Hotel Tier */}
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold text-[#374151]">
                Stay Category
              </label>
              <div className="space-y-2">
                {HOTEL_TIERS.map((tier) => {
                  const active = selectedTier.id === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTier(tier)}
                      className={`flex w-full items-center justify-between rounded-xl border p-3 text-left transition ${
                        active
                          ? 'border-[#111315] bg-white shadow-sm'
                          : 'border-[#E5E7EB] bg-white/60 hover:bg-white'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-bold text-[#111315]">{tier.label}</p>
                        <p className="text-[11px] text-[#6B7280]">{tier.note}</p>
                      </div>
                      <span className="text-xs font-semibold text-[#111315]">
                        {tier.delta === 0 ? 'Base' : `+${formatINR(tier.delta)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Travelers Count */}
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold text-[#374151]">
                Number of Travelers
              </label>
              <div className="flex items-center justify-between rounded-xl border border-[#D1D5DB] bg-white px-4 py-2.5">
                <span className="text-xs font-semibold text-[#111315]">
                  {guests} {guests === 1 ? 'Traveler' : 'Travelers'}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    className="h-7 w-7 rounded-full bg-[#F2F3F5] text-sm font-bold text-[#111315]"
                  >
                    -
                  </button>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(20, g + 1))}
                    className="h-7 w-7 rounded-full bg-[#F2F3F5] text-sm font-bold text-[#111315]"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="mt-5 rounded-2xl border border-[#E5E7EB] bg-white p-4">
              <div className="flex items-center justify-between text-xs text-[#6B7280]">
                <span>Rate per person</span>
                <span className="font-semibold text-[#111315]">{formatINR(perPersonPrice)}</span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-[#F0F1F3] pt-2.5">
                <span className="text-xs font-semibold text-[#111315]">
                  Total ({guests} {guests === 1 ? 'Guest' : 'Guests'})
                </span>
                <span className="text-xl font-bold text-[#111315]">{formatINR(totalPrice)}</span>
              </div>
              <p className="mt-1 text-[11px] text-emerald-700">
                No advance payment required to submit your inquiry
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onProceedToBook({
                  pkg,
                  tier: selectedTier.label,
                  pickupCity: selectedPickup,
                  guests,
                  totalPrice,
                  perPersonPrice,
                })
              }
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#111315] py-3.5 text-sm font-semibold text-white transition hover:bg-[#23272B]"
            >
              <Calendar className="h-4 w-4" />
              Send Inquiry
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#6B7280]">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              Free date change up to 7 days prior
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
