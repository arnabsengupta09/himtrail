import React from 'react';
import { X, MapPin, Calendar, Mountain, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PACKAGES, formatINR } from '../data/travelData';

export default function DestinationModal({
  destination,
  onClose,
  onSelectPackage,
  onFilterPackagesByDest,
}) {
  if (!destination) return null;

  const matchingPackages = PACKAGES.filter((p) => p.destinationId === destination.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm sm:p-6">
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[26px] bg-white shadow-2xl">
        <div className="relative h-56 sm:h-64">
          <img
            src={destination.image}
            alt={destination.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close destination modal"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#111315]"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="absolute bottom-5 left-5 right-5 text-white">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5 text-amber-300" />
              {destination.state}
            </span>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">{destination.name}</h2>
          </div>
        </div>

        <div className="p-5 sm:p-7">
          <div className="grid grid-cols-3 gap-3 rounded-2xl bg-[#F8F9FA] p-3.5 text-center">
            <div>
              <span className="block text-[11px] text-[#6B7280]">Ideal Duration</span>
              <span className="text-xs font-bold text-[#111315] sm:text-sm">
                {destination.duration}
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-[#6B7280]">Best Season</span>
              <span className="text-xs font-bold text-[#111315] sm:text-sm">
                {destination.bestTime}
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-[#6B7280]">Altitude</span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#111315] sm:text-sm">
                <Mountain className="h-3.5 w-3.5 text-amber-600" />
                {destination.altitude}
              </span>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
            {destination.description}
          </p>

          <div className="mt-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
              Top Experiences
            </h3>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {destination.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-xl border border-[#E5E7EB] px-3 py-2 text-xs font-medium text-[#111315]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {matchingPackages.length > 0 ? (
            <div className="mt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                Available Tour Packages
              </h3>
              <div className="mt-2.5 space-y-2.5">
                {matchingPackages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E5E7EB] bg-[#FAFAFB] p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#111315]">{pkg.title}</p>
                      <p className="mt-0.5 text-xs text-[#6B7280]">
                        {pkg.duration} · Ex-{pkg.pickupCities[0]} ·{' '}
                        <strong className="text-[#111315]">
                          {formatINR(pkg.pricePerPerson)}
                        </strong>{' '}
                        / person
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectPackage(pkg)}
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#111315] px-4 py-2 text-xs font-semibold text-white hover:bg-[#23272B]"
                    >
                      Send Inquiry <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-6 flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#E5E7EB] bg-[#FAFAFB] p-4 sm:flex-row">
              <div>
                <p className="text-sm font-bold text-[#111315]">
                  Custom {destination.name} Trip
                </p>
                <p className="text-xs text-[#6B7280]">
                  Packages starting from {formatINR(destination.priceFrom)} / person ({destination.pickup})
                </p>
              </div>
              <button
                type="button"
                onClick={() => onFilterPackagesByDest(destination)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#111315] px-5 py-2.5 text-xs font-semibold text-white"
              >
                <Calendar className="h-3.5 w-3.5" />
                Send Inquiry
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
