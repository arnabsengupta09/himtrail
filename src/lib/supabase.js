import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://rojtwffzywamncnfbzrl.supabase.co';
const supabasePublishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_pP2VeOSmf0KoDQPS1og29Q_JzlppJGX';

export const supabase = createClient(supabaseUrl, supabasePublishableKey);

/**
 * Saves a tour, package, cab/Volvo, stay, or custom planner inquiry to Supabase.
 */
export async function submitTourInquiry(record) {
  const { error } = await supabase.from('tour_inquiries').insert([
    {
      inquiry_code: record.id,
      title: record.title,
      service_type: record.serviceType,
      tier: record.tier || 'Standard Comfort',
      destination: record.destination,
      full_name: record.fullName.trim(),
      phone: record.phone.trim(),
      email: record.email.trim(),
      check_in: record.checkIn || null,
      check_out: record.checkOut || null,
      guests: Number(record.guests) || 2,
      pickup_city: record.pickupCity || null,
      meal_pref: record.mealPref || 'Pure Veg',
      estimated_total: Number(record.totalAmount) || 0,
      notes: record.notes?.trim() || null,
      source: record.source || 'website',
      status: record.status || 'Inquiry Sent',
    },
  ]);

  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

/**
 * Saves a custom quote / contact form submission to Supabase.
 */
export async function submitContactInquiry(form) {
  const { error } = await supabase.from('contact_inquiries').insert([
    {
      full_name: form.name.trim(),
      phone: form.phone.trim(),
      preferred_region: form.region || 'Himachal Pradesh',
      travel_month: form.month?.trim() || null,
      message: form.message?.trim() || null,
      status: 'New Inquiry',
    },
  ]);

  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

/**
 * Saves a traveler portal mobile sign-in lead to Supabase.
 */
export async function submitTravelerLead({ name, phone }) {
  const { error } = await supabase.from('traveler_leads').insert([
    {
      full_name: name?.trim() || 'Traveler',
      phone: phone.trim(),
      source: 'traveler_portal',
    },
  ]);

  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}
