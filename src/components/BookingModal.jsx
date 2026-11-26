import React, { useState } from 'react';
import { X, CheckCircle2, Calendar, Users, MapPin, ShieldCheck, Printer } from 'lucide-react';
import { formatINR } from '../data/travelData';
import { submitTourInquiry } from '../lib/supabase';

export default function BookingModal({ draft, onClose, onConfirmBooking }) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    checkIn: draft?.checkIn || '2026-12-18',
    checkOut: draft?.checkOut || '',
    guests: draft?.guests || 2,
    pickupCity: draft?.pickupCity || 'Delhi NCR',
    mealPref: 'Pure Veg',
    notes: '',
  });
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  if (!draft) return null;

  const perPerson = draft.perPersonPrice || draft.unitPrice || 11499;
  const computedTotal = perPerson * form.guests;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setIsSubmitting(true);

    const bookingId = `HT-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const record = {
      id: bookingId,
      title: draft.title,
      serviceType: draft.serviceType || 'Curated Tour Package',
      tier: draft.tier || 'Standard Comfort',
      destination: draft.destination || draft.title,
      fullName: form.fullName,
      phone: form.phone,
      email: form.email,
      checkIn: form.checkIn,
      checkOut: form.checkOut || null,
      guests: form.guests,
      pickupCity: form.pickupCity,
      mealPref: form.mealPref,
      notes: form.notes,
      source: draft.source || 'booking_modal',
      totalAmount: computedTotal,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      status: 'Inquiry Sent',
    };

    const result = await submitTourInquiry(record);
    setIsSubmitting(false);

    if (!result.ok) {
      setSubmitError(`Could not save inquiry right now: ${result.error}`);
      return;
    }

    onConfirmBooking(record);
    setConfirmedBooking(record);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm sm:p-6">
      <div className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[26px] bg-white p-5 shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking modal"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F5F7] text-[#111315] hover:bg-[#E5E7EB]"
        >
          <X className="h-4 w-4" />
        </button>

        {confirmedBooking ? (
          <div className="py-3 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <span className="mt-4 inline-block rounded-full bg-[#F4F5F7] px-3 py-1 text-xs font-bold tracking-wider text-[#111315]">
              INQUIRY ID: {confirmedBooking.id}
            </span>
            <h2 className="mt-3 text-2xl font-bold text-[#111315]">
              {confirmedBooking.status}!
            </h2>
            <p className="mt-1.5 text-sm text-[#6B7280]">
              We&apos;ve saved your inquiry and our Himachal &amp; Uttarakhand team will reach out to{' '}
              <strong>{confirmedBooking.phone}</strong> shortly.
            </p>

            <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-[#FAFAFB] p-4 text-left text-xs">
              <div className="flex justify-between border-b border-[#E5E7EB] pb-2.5">
                <span className="text-[#6B7280]">Trip / Service</span>
                <span className="font-bold text-[#111315]">{confirmedBooking.title}</span>
              </div>
              <div className="mt-2.5 flex justify-between">
                <span className="text-[#6B7280]">Lead Traveler</span>
                <span className="font-semibold text-[#111315]">{confirmedBooking.fullName}</span>
              </div>
              <div className="mt-2 flex justify-between">
                <span className="text-[#6B7280]">Check-In &amp; Pickup</span>
                <span className="font-semibold text-[#111315]">
                  {confirmedBooking.checkIn} · {confirmedBooking.pickupCity}
                </span>
              </div>
              <div className="mt-2 flex justify-between">
                <span className="text-[#6B7280]">Guests &amp; Meal Pref</span>
                <span className="font-semibold text-[#111315]">
                  {confirmedBooking.guests} Guests · {confirmedBooking.mealPref}
                </span>
              </div>
              <div className="mt-3 flex justify-between border-t border-[#E5E7EB] pt-2.5 text-sm">
                <span className="font-semibold text-[#111315]">Estimated Total</span>
                <span className="font-bold text-[#111315]">
                  {formatINR(confirmedBooking.totalAmount)}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#D1D5DB] py-3 text-xs font-semibold text-[#111315] hover:bg-[#F8F9FA]"
              >
                <Printer className="h-4 w-4" />
                Print Voucher
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-full bg-[#111315] py-3 text-xs font-semibold text-white hover:bg-[#23272B]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">
              {draft.serviceType || 'Tour Reservation'}
            </span>
            <h2 className="mt-1 pr-8 text-xl font-bold text-[#111315] sm:text-2xl">
              {draft.title}
            </h2>

            <div className="mt-3 flex flex-wrap gap-3 text-xs text-[#6B7280]">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" /> {form.pickupCity}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" /> {form.checkIn}
              </span>
              <span className="inline-flex items-center gap-1">
                <Users className="h-3.5 w-3.5" /> {form.guests} People
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#111315]">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Riya Kulkarni"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm outline-none focus:border-[#111315]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#111315]">
                  Mobile / WhatsApp (+91) *
                </label>
                <input
                  required
                  type="tel"
                  placeholder="+91 98XXX XXXXX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm outline-none focus:border-[#111315]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#111315]">
                  Email Address *
                </label>
                <input
                  required
                  type="email"
                  placeholder="riya@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm outline-none focus:border-[#111315]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#111315]">
                  Preferred Departure Date
                </label>
                <input
                  type="date"
                  value={form.checkIn}
                  onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm outline-none focus:border-[#111315]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#111315]">
                  Guests
                </label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={form.guests}
                  onChange={(e) =>
                    setForm({ ...form, guests: Math.max(1, Number(e.target.value) || 1) })
                  }
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm outline-none focus:border-[#111315]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#111315]">
                  Meal Preference
                </label>
                <select
                  value={form.mealPref}
                  onChange={(e) => setForm({ ...form, mealPref: e.target.value })}
                  className="w-full rounded-xl border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#111315]"
                >
                  <option>Pure Veg</option>
                  <option>Jain Meals</option>
                  <option>Veg + Non-Veg</option>
                </select>
              </div>
            </div>

            <div className="mt-3.5">
              <label className="mb-1 block text-xs font-semibold text-[#111315]">
                Notes / Special Requests (Optional)
              </label>
              <textarea
                rows={2}
                placeholder="E.g. senior-friendly ground floor room, flight arrival time, snow activities..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2 text-sm outline-none focus:border-[#111315]"
              />
            </div>

            <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#F8F9FA] px-4 py-3.5">
              <div>
                <span className="block text-[11px] text-[#6B7280]">
                  Estimated Package Value ({form.guests} Guests)
                </span>
                <span className="text-lg font-bold text-[#111315]">
                  {formatINR(computedTotal)}
                </span>
              </div>
              <div className="text-right">
                <span className="block text-[11px] text-[#6B7280]">Upfront Payment</span>
                <span className="text-sm font-bold text-emerald-700">
                  Not Required
                </span>
              </div>
            </div>

            {submitError && (
              <p className="mt-3 rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-5 w-full rounded-full bg-[#111315] py-3.5 text-sm font-semibold text-white transition hover:bg-[#23272B] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? 'Saving Inquiry...' : 'Send Inquiry'}
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#6B7280]">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              Free custom quote on WhatsApp &amp; Email · Zero upfront charges
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
