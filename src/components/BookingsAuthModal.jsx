import React, { useState } from 'react';
import { X, BookmarkCheck, Trash2, UserCheck } from 'lucide-react';
import { formatINR } from '../data/travelData';
import { submitTravelerLead } from '../lib/supabase';

export default function BookingsAuthModal({
  bookings,
  userPhone,
  onSignIn,
  onDeleteBooking,
  onClose,
}) {
  const [phoneInput, setPhoneInput] = useState(userPhone || '');
  const [nameInput, setNameInput] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!phoneInput.trim()) return;
    setSigningIn(true);
    const name = nameInput.trim() || 'Traveler';
    await submitTravelerLead({ name, phone: phoneInput.trim() });
    setSigningIn(false);
    onSignIn({ phone: phoneInput.trim(), name });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm sm:p-6">
      <div className="relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-[26px] bg-white p-5 shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close account modal"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F5F7] text-[#111315]"
        >
          <X className="h-4 w-4" />
        </button>

        <h2 className="text-xl font-bold text-[#111315] sm:text-2xl">
          Traveler Portal &amp; My Trips
        </h2>
        <p className="mt-1 text-xs text-[#6B7280]">
          Sign in with your mobile number or review your saved Himachal &amp; Uttarakhand bookings.
        </p>

        {!userPhone ? (
          <form onSubmit={handleLogin} className="mt-5 space-y-3 rounded-2xl bg-[#F8F9FA] p-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#111315]">Your Name</label>
              <input
                type="text"
                placeholder="e.g. Siddharth Nair"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="w-full rounded-xl border border-[#D1D5DB] bg-white px-3.5 py-2 text-sm outline-none focus:border-[#111315]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#111315]">
                Mobile Number (+91)
              </label>
              <input
                required
                type="tel"
                placeholder="+91 98XXX XXXXX"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                className="w-full rounded-xl border border-[#D1D5DB] bg-white px-3.5 py-2 text-sm outline-none focus:border-[#111315]"
              />
            </div>
            <button
              type="submit"
              disabled={signingIn}
              className="w-full rounded-full bg-[#111315] py-2.5 text-xs font-semibold text-white disabled:opacity-60"
            >
              {signingIn ? 'Signing In...' : 'Sign In with Mobile'}
            </button>
          </form>
        ) : (
          <div className="mt-4 flex items-center justify-between rounded-2xl bg-emerald-50 px-4 py-3 text-xs text-emerald-900">
            <span className="inline-flex items-center gap-2 font-semibold">
              <UserCheck className="h-4 w-4 text-emerald-700" />
              Signed in as {userPhone}
            </span>
            <button
              type="button"
              onClick={() => onSignIn(null)}
              className="font-semibold underline"
            >
              Sign Out
            </button>
          </div>
        )}

        <div className="mt-6">
          <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6B7280]">
            <BookmarkCheck className="h-4 w-4 text-[#111315]" />
            Saved Inquiries ({bookings.length})
          </h3>

          {bookings.length === 0 ? (
            <div className="mt-3 rounded-2xl border border-dashed border-[#D1D5DB] p-6 text-center text-xs text-[#6B7280]">
              No active inquiries yet. Pick any Himachal or Uttarakhand tour package and click{' '}
              <strong>Send Inquiry</strong> to save your trip request!
            </div>
          ) : (
            <div className="mt-3 space-y-3">
              {bookings.map((b) => (
                <div
                  key={b.id}
                  className="rounded-2xl border border-[#E5E7EB] bg-[#FAFAFB] p-4 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="rounded-full bg-[#111315] px-2 py-0.5 text-[10px] font-bold text-white">
                        {b.id}
                      </span>
                      <h4 className="mt-1.5 text-sm font-bold text-[#111315]">{b.title}</h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteBooking(b.id)}
                      aria-label="Cancel booking"
                      className="rounded-lg p-1.5 text-[#9CA3AF] hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[#5E656E]">
                    <span>Date: {b.checkIn}</span>
                    <span>Guests: {b.guests}</span>
                    <span>Pickup: {b.pickupCity}</span>
                    <span className="font-bold text-[#111315]">
                      Total: {formatINR(b.totalAmount)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
