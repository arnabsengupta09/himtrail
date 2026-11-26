import React, { useState } from 'react';
import {
  Star,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Mountain,
} from 'lucide-react';
import { TESTIMONIALS, FAQS } from '../data/travelData';
import { submitContactInquiry } from '../lib/supabase';

export default function TrustAndContact({ onQuickInquiry }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    region: 'Himachal Pradesh',
    month: 'December 2026',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.phone.trim()) return;
    setSubmitError('');
    setIsSubmitting(true);

    const result = await submitContactInquiry(contactForm);
    setIsSubmitting(false);

    if (!result.ok) {
      setSubmitError(`Could not submit inquiry right now: ${result.error}`);
      return;
    }

    setSubmitted(true);
    if (onQuickInquiry) onQuickInquiry(contactForm);
    setTimeout(() => {
      setContactForm({
        name: '',
        phone: '',
        region: 'Himachal Pradesh',
        month: 'December 2026',
        message: '',
      });
    }, 300);
  };

  return (
    <>
      {/* Traveler Stories */}
      <section className="bg-[#F8F9FA] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                Loved by 12,000+ Indian Travelers
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-[#111315] sm:text-4xl">
                Stories from the mountains
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#6B7280]">
              Verified reviews from families, honeymooners, and trekking groups across Mumbai,
              Bengaluru, Delhi NCR, and Pune.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="flex flex-col justify-between rounded-[24px] border border-[#E5E7EB] bg-white p-6 shadow-card"
              >
                <div>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#374151]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 border-t border-[#F0F1F3] pt-4">
                  <p className="text-sm font-bold text-[#111315]">{t.name}</p>
                  <p className="text-xs text-[#6B7280]">
                    {t.city} · {t.trip}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-[900px] px-5 py-16 sm:px-8">
        <h2 className="text-center text-3xl font-semibold tracking-[-0.025em] text-[#111315] sm:text-4xl">
          Frequently Asked Questions
        </h2>
        <div className="mt-8 divide-y divide-[#E5E7EB] rounded-[24px] border border-[#E5E7EB] bg-white px-5 sm:px-7">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm font-semibold text-[#111315] sm:text-base">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#6B7280] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#111315]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">{faq.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact & Custom Trip Request */}
      <section id="contact" className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-8 sm:pb-24">
        <div className="overflow-hidden rounded-[28px] bg-[#111315] text-white sm:rounded-[34px]">
          <div className="grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-amber-300">
                Himachal &amp; Uttarakhand Trip Desk
              </span>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl">
                Want a custom Himachal or Uttarakhand itinerary?
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
                Tell our Manali &amp; Shimla travel specialists your dates, group size, and budget.
                Receive a curated day-by-day quote on WhatsApp &amp; Email within 30 minutes.
              </p>

              <div className="mt-8 space-y-4 text-sm text-white/85">
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-amber-400" />
                  <span>Mall Road &amp; Aleo Base Office, Manali, Himachal Pradesh 175131</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-amber-400" />
                  <span>+91 98160 44210 (Manali Desk) · +91 94120 77315 (Dehradun Desk)</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-amber-400" />
                  <span>trips@himtrail.in</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center rounded-[24px] bg-white/10 p-8 text-center backdrop-blur-md">
                  <CheckCircle2 className="h-12 w-12 text-emerald-400" />
                  <h3 className="mt-4 text-xl font-bold">Callback Request Received!</h3>
                  <p className="mt-2 max-w-sm text-sm text-white/75">
                    Our local Himachal travel planner will reach out shortly with tailored options.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#111315]"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-[24px] bg-white p-5 text-[#111315] sm:p-7"
                >
                  <h3 className="text-lg font-bold">Request a Free Custom Quote</h3>
                  <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold">Full Name</label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Aarav Verma"
                        value={contactForm.name}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, name: e.target.value })
                        }
                        className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 text-sm outline-none focus:border-[#111315]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">WhatsApp / Phone</label>
                      <input
                        required
                        type="tel"
                        placeholder="+91 98XXX XXXXX"
                        value={contactForm.phone}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, phone: e.target.value })
                        }
                        className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 text-sm outline-none focus:border-[#111315]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">Preferred Region</label>
                      <select
                        value={contactForm.region}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, region: e.target.value })
                        }
                        className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#111315]"
                      >
                        <option>Himachal Pradesh</option>
                        <option>Uttarakhand</option>
                        <option>Both Himachal &amp; Uttarakhand</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">Travel Month</label>
                      <input
                        type="text"
                        value={contactForm.month}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, month: e.target.value })
                        }
                        className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 text-sm outline-none focus:border-[#111315]"
                      />
                    </div>
                  </div>
                  <div className="mt-3.5">
                    <label className="mb-1 block text-xs font-semibold">
                      Destinations, Group Size or Notes
                    </label>
                    <textarea
                      rows={3}
                      placeholder="E.g. 4 adults from Mumbai looking for 6 days in Manali & Kasol with private cab..."
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, message: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 text-sm outline-none focus:border-[#111315]"
                    />
                  </div>
                  {submitError && (
                    <p className="mt-3 rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                      {submitError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111315] py-3.5 text-sm font-semibold text-white transition hover:bg-[#23272B] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {isSubmitting ? 'Sending Inquiry...' : 'Get Custom Itinerary'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E5E7EB] bg-white py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111315] text-white">
              <Mountain className="h-4 w-4" />
            </span>
            <div>
              <span className="text-lg font-bold tracking-tight lowercase text-[#111315]">
                himtrail
              </span>
              <p className="text-xs text-[#6B7280]">
                Himachal Pradesh &amp; Uttarakhand Travel Specialists
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs font-medium text-[#6B7280]">
            <a href="#home" className="hover:text-[#111315]">
              Home
            </a>
            <a href="#destinations" className="hover:text-[#111315]">
              Destinations
            </a>
            <a href="#planner" className="hover:text-[#111315]">
              Trip Planner
            </a>
            <a href="#packages" className="hover:text-[#111315]">
              Tour Packages
            </a>
            <a href="#about" className="hover:text-[#111315]">
              About Us
            </a>
            <a href="#contact" className="hover:text-[#111315]">
              Contact
            </a>
          </div>

          <p className="text-xs text-[#9CA3AF]">
            © 2026 himtrail Tours Pvt. Ltd. · Registered Himachal Tourism Partner
          </p>
        </div>
      </footer>
    </>
  );
}
