import React, { useState } from 'react';
import {
  MapPin,
  Calendar,
  Users,
  ArrowUpRight,
  Compass,
  Bus,
  Building2,
  ChevronDown,
  Minus,
  Plus,
} from 'lucide-react';
import Navbar from './Navbar';
import { HERO_SLIDES, DESTINATIONS } from '../data/travelData';

export default function HeroSection({
  savedBookingsCount,
  onOpenAuth,
  onSearchReserve,
  onExploreTours,
}) {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [bookingTab, setBookingTab] = useState('tour'); // 'tour' | 'cab' | 'hotel'
  const [destination, setDestination] = useState(DESTINATIONS[0].name);
  const [checkIn, setCheckIn] = useState('2026-12-18');
  const [checkOut, setCheckOut] = useState('2026-12-23');
  const [guests, setGuests] = useState(4);
  const [pickupCity, setPickupCity] = useState('Delhi NCR');

  const currentSlide = HERO_SLIDES[activeSlideIdx];

  const handleSlideChange = (idx) => {
    setActiveSlideIdx(idx);
    setDestination(HERO_SLIDES[idx].defaultDestination.replace(', Himachal', '').replace(', Uttarakhand', ''));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearchReserve({
      mode: bookingTab,
      destination,
      checkIn,
      checkOut,
      guests,
      pickupCity,
    });
  };

  const tabs = [
    { id: 'tour', label: 'Tour', icon: Compass },
    { id: 'cab', label: 'Cab / Volvo', icon: Bus },
    { id: 'hotel', label: 'Hotels', icon: Building2 },
  ];

  return (
    <section id="home" className="w-full">
      <div className="relative flex min-h-[640px] w-full flex-col justify-between overflow-hidden bg-[#111315] lg:min-h-[720px]">
        {/* Background Image with smooth crossfade */}
        <div className="absolute inset-0">
          {HERO_SLIDES.map((slide, idx) => (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.label}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
                idx === activeSlideIdx ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          {/* Atmospheric dark-left / warm-right gradient matching reference */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D10]/85 via-[#0B0D10]/45 to-[#0B0D10]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/80 via-transparent to-[#0B0D10]/45" />
        </div>

        {/* Integrated Top Navbar */}
        <Navbar savedBookingsCount={savedBookingsCount} onOpenAuth={onOpenAuth} />

        {/* Main Hero Content */}
        <div className="relative z-20 mx-auto grid w-full max-w-[1320px] grid-cols-1 items-end gap-8 px-5 pb-10 pt-10 sm:px-8 sm:pb-12 sm:pt-14 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-10 lg:pb-14 lg:pt-16">
          {/* Left Hero Copy + Connected Pill CTA */}
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-white/90 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              Based in Manali &amp; Shimla · Curated for Indian Travelers
            </div>

            <h1 className="max-w-xl text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[64px]">
              {currentSlide.headlineTop}
              <br />
              <span className="text-[#CBD2D9]">{currentSlide.headlineAccent}</span>
            </h1>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
              {currentSlide.subtitle}
            </p>

            {/* Signature Connected Pill CTA from Reference */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreTours}
                className="group inline-flex items-center"
              >
                <span className="rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#111315] shadow-lg transition-colors group-hover:bg-neutral-100">
                  Take a tour
                </span>
                <span className="-mx-1.5 h-3.5 w-4 bg-white transition-colors group-hover:bg-neutral-100" />
                <span className="flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-white bg-[#111315] text-white shadow-lg transition-transform duration-300 group-hover:rotate-12">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </button>

              <span className="text-xs font-medium text-white/70 sm:text-sm">
                Starting from <strong className="text-white">₹7,499</strong> / person
              </span>
            </div>
          </div>

          {/* Right Floating Booking Card */}
          <div className="lg:col-span-5 lg:justify-self-end lg:w-full lg:max-w-[410px]">
            <form
              onSubmit={handleSubmit}
              className="rounded-[26px] bg-white p-5 text-[#111315] shadow-booking sm:p-6"
            >
              {/* Mode Tabs: Tour | Cab / Volvo | Hotels */}
              <div className="grid grid-cols-3 gap-1.5 rounded-full bg-[#F2F3F5] p-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = bookingTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setBookingTab(tab.id)}
                      className={`flex items-center justify-center gap-1.5 rounded-full px-2.5 py-2 text-xs font-semibold transition-all ${
                        active
                          ? 'bg-white text-[#111315] shadow-sm'
                          : 'text-[#6B7280] hover:text-[#111315]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 space-y-3.5">
                {/* Destination Selector */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#111315]">
                    {bookingTab === 'cab' ? 'Route / Destination' : 'Destination'}
                  </label>
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
                    <select
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full appearance-none rounded-full border border-[#E5E7EB] bg-white py-2.5 pl-10 pr-9 text-xs font-medium text-[#111315] outline-none transition focus:border-[#111315] sm:text-sm"
                    >
                      {DESTINATIONS.map((dest) => (
                        <option key={dest.id} value={dest.name}>
                          {dest.name} ({dest.regionTag})
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
                  </div>
                </div>

                {/* Pickup City (shown cleanly for Indian travelers) */}
                {bookingTab !== 'hotel' && (
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#111315]">
                      Pickup City
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Delhi NCR', 'Chandigarh', 'Dehradun', 'Haridwar'].map((city) => (
                        <button
                          key={city}
                          type="button"
                          onClick={() => setPickupCity(city)}
                          className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                            pickupCity === city
                              ? 'bg-[#111315] text-white'
                              : 'border border-[#E5E7EB] bg-[#F8F9FA] text-[#5E656E] hover:border-[#111315]/40'
                          }`}
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Check In & Check Out */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#111315]">
                      Check In
                    </label>
                    <div className="relative">
                      <Calendar className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B7280]" />
                      <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => {
                          const nextIn = e.target.value;
                          setCheckIn(nextIn);
                          if (nextIn && checkOut && nextIn > checkOut) {
                            setCheckOut(nextIn);
                          }
                        }}
                        className="w-full rounded-full border border-[#E5E7EB] bg-white py-2.5 pl-8 pr-2.5 text-xs font-medium text-[#111315] outline-none transition focus:border-[#111315]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#111315]">
                      Check Out
                    </label>
                    <div className="relative">
                      <Calendar className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B7280]" />
                      <input
                        type="date"
                        value={checkOut}
                        min={checkIn}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full rounded-full border border-[#E5E7EB] bg-white py-2.5 pl-8 pr-2.5 text-xs font-medium text-[#111315] outline-none transition focus:border-[#111315]"
                      />
                    </div>
                  </div>
                </div>

                {/* Guests Stepper */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#111315]">
                    Guest
                  </label>
                  <div className="flex items-center justify-between rounded-full border border-[#E5E7EB] bg-white px-3.5 py-2">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#111315] sm:text-sm">
                      <Users className="h-4 w-4 text-[#6B7280]" />
                      <span>
                        {guests} {guests === 1 ? 'Person' : 'People'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Decrease guests"
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F2F3F5] text-[#111315] transition hover:bg-[#E5E7EB]"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        aria-label="Increase guests"
                        onClick={() => setGuests((g) => Math.min(24, g + 1))}
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F2F3F5] text-[#111315] transition hover:bg-[#E5E7EB]"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Inquiry Button */}
              <button
                type="submit"
                className="mt-5 w-full rounded-full bg-[#111315] py-3.5 text-sm font-semibold text-white transition hover:bg-[#23272B] active:scale-[0.99]"
              >
                Send Inquiry
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Carousel Progress Bars matching reference */}
        <div className="relative z-20 mx-auto w-full max-w-4xl px-5 pb-6 sm:px-8">
          <div className="grid grid-cols-3 gap-3">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => handleSlideChange(idx)}
                aria-label={`Show ${slide.label}`}
                className="group py-2 text-left"
              >
                <div
                  className={`h-[3px] w-full rounded-full transition-all duration-300 ${
                    idx === activeSlideIdx
                      ? 'bg-white'
                      : 'bg-white/30 group-hover:bg-white/60'
                  }`}
                />
                <span
                  className={`mt-1.5 hidden text-[11px] font-medium transition sm:block ${
                    idx === activeSlideIdx ? 'text-white' : 'text-white/55'
                  }`}
                >
                  {slide.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
