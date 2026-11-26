<script setup>
import { ref, computed, watch } from 'vue';
import { DESTINATIONS, formatINR } from '../data/travelData';

const emit = defineEmits(['reserve']);

const regionFilter = ref('All');
const selectedDestId = ref(DESTINATIONS[0].id);
const pickupHub = ref('Delhi NCR');
const transportMode = ref('innova');
const stayTier = ref('deluxe');
const nights = ref(4);
const travelers = ref(4);
const seasonMode = ref('regular');
const includeBonfireDinner = ref(true);

const PICKUP_HUBS = [
  { id: 'Delhi NCR', label: 'Delhi NCR', extraPerPerson: 0, driveHint: '10–12 hrs overnight' },
  { id: 'Chandigarh', label: 'Chandigarh', extraPerPerson: -900, driveHint: '6–8 hrs mountain drive' },
  { id: 'Dehradun / Haridwar', label: 'Dehradun / Haridwar', extraPerPerson: -700, driveHint: '5–7 hrs Garhwal route' },
  { id: 'Airport Pickup', label: 'Bhuntar / Jolly Grant Airport', extraPerPerson: 1800, driveHint: '1.5–3 hrs direct cab' },
];

const TRANSPORT_MODES = [
  { id: 'volvo', label: 'AC Volvo + Local Cab', multiplier: 0.92, note: 'Best for couples & budget' },
  { id: 'sedan', label: 'Private Dzire / Etios', multiplier: 1.0, note: 'Ideal for 2–3 guests' },
  { id: 'innova', label: 'Innova Crysta (6+1)', multiplier: 1.18, note: 'Top choice for families' },
  { id: 'urbania', label: 'Force Urbania (12-Seater)', multiplier: 1.32, note: 'Spacious group luxury' },
];

const STAY_TIERS = [
  { id: 'standard', label: 'Standard 3★', nightRate: 1800, desc: 'Clean mountain hotels' },
  { id: 'deluxe', label: 'Deluxe Valley View', nightRate: 2750, desc: 'Balcony cottages & MAP meals' },
  { id: 'luxury', label: 'Boutique Chalet', nightRate: 4400, desc: 'Heated pine suites & spa' },
];

const filteredDestinations = computed(() => {
  if (regionFilter.value === 'All') return DESTINATIONS;
  return DESTINATIONS.filter((d) => d.state === regionFilter.value);
});

watch(regionFilter, () => {
  const stillExists = filteredDestinations.value.some((d) => d.id === selectedDestId.value);
  if (!stillExists && filteredDestinations.value.length > 0) {
    selectedDestId.value = filteredDestinations.value[0].id;
  }
});

const selectedDest = computed(
  () => DESTINATIONS.find((d) => d.id === selectedDestId.value) || DESTINATIONS[0]
);

const selectedTransport = computed(
  () => TRANSPORT_MODES.find((t) => t.id === transportMode.value) || TRANSPORT_MODES[1]
);

const selectedStay = computed(
  () => STAY_TIERS.find((s) => s.id === stayTier.value) || STAY_TIERS[1]
);

const selectedHub = computed(
  () => PICKUP_HUBS.find((h) => h.id === pickupHub.value) || PICKUP_HUBS[0]
);

const altitudeNumber = computed(() => {
  const digits = String(selectedDest.value.altitude || '2000').replace(/[^0-9]/g, '');
  return Number(digits) || 2000;
});

const isHighAltitude = computed(() => altitudeNumber.value >= 2800);

const perPersonEstimate = computed(() => {
  const stayCost = selectedStay.value.nightRate * nights.value;
  const baseTransfer = 3200 * selectedTransport.value.multiplier;
  const hubDelta = selectedHub.value.extraPerPerson;
  const seasonFactor = seasonMode.value === 'peak' ? 1.15 : 1.0;
  const groupDiscount = travelers.value >= 6 ? 0.92 : travelers.value >= 4 ? 0.96 : 1.0;
  const addOn = includeBonfireDinner.value ? 650 : 0;

  const raw = (stayCost + baseTransfer + hubDelta + addOn) * seasonFactor * groupDiscount;
  return Math.max(4999, Math.round(raw / 100) * 100);
});

const groupTotal = computed(() => perPersonEstimate.value * travelers.value);

function handleReserveCustom() {
  emit('reserve', {
    title: `Custom ${selectedDest.value.name} (${nights.value}N/${nights.value + 1}D)`,
    serviceType: `Vue Custom Trip · ${selectedStay.value.label}`,
    tier: selectedStay.value.label,
    destination: selectedDest.value.name,
    perPersonPrice: perPersonEstimate.value,
    pickupCity: selectedHub.value.label,
    guests: travelers.value,
    checkIn: '2026-12-20',
  });
}
</script>

<template>
  <section id="planner" class="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16">
    <div class="overflow-hidden rounded-[28px] border border-[#E5E7EB] bg-[#FAFAFB] p-5 shadow-card sm:rounded-[34px] sm:p-8 lg:p-10">
      <!-- Header -->
      <div class="flex flex-col justify-between gap-4 border-b border-[#E5E7EB] pb-6 md:flex-row md:items-end">
        <div>
          <span class="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#111315] shadow-sm">
            <span class="h-2 w-2 rounded-full bg-emerald-500"></span>
            Interactive Vue.js Trip Estimator
          </span>
          <h2 class="mt-3 text-2xl font-semibold tracking-[-0.025em] text-[#111315] sm:text-3xl lg:text-4xl">
            Build &amp; price your own mountain trip
          </h2>
          <p class="mt-2 max-w-2xl text-xs leading-relaxed text-[#6B7280] sm:text-sm">
            Customize your Himachal Pradesh or Uttarakhand circuit in real time — adjust nights, cab type,
            boarding city, and stay tier to lock an instant INR estimate.
          </p>
        </div>

        <!-- Region Pills -->
        <div class="inline-flex self-start rounded-full bg-white p-1 shadow-sm md:self-auto">
          <button
            v-for="reg in ['All', 'Himachal Pradesh', 'Uttarakhand']"
            :key="reg"
            type="button"
            @click="regionFilter = reg"
            class="rounded-full px-3.5 py-1.5 text-xs font-semibold transition"
            :class="
              regionFilter === reg
                ? 'bg-[#111315] text-white'
                : 'text-[#5E656E] hover:text-[#111315]'
            "
          >
            {{ reg === 'All' ? 'Both States' : reg }}
          </button>
        </div>
      </div>

      <!-- Main Builder Grid -->
      <div class="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-12">
        <!-- Controls Column -->
        <div class="space-y-6 lg:col-span-7">
          <!-- Destination & Boarding Hub -->
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label class="mb-1.5 block text-xs font-semibold text-[#111315]">
                Destination Circuit
              </label>
              <select
                v-model="selectedDestId"
                class="w-full rounded-2xl border border-[#D1D5DB] bg-white px-3.5 py-3 text-xs font-semibold text-[#111315] outline-none transition focus:border-[#111315] sm:text-sm"
              >
                <option v-for="dest in filteredDestinations" :key="dest.id" :value="dest.id">
                  {{ dest.name }} ({{ dest.regionTag }})
                </option>
              </select>
            </div>

            <div>
              <label class="mb-1.5 block text-xs font-semibold text-[#111315]">
                Boarding Hub
              </label>
              <select
                v-model="pickupHub"
                class="w-full rounded-2xl border border-[#D1D5DB] bg-white px-3.5 py-3 text-xs font-semibold text-[#111315] outline-none transition focus:border-[#111315] sm:text-sm"
              >
                <option v-for="hub in PICKUP_HUBS" :key="hub.id" :value="hub.id">
                  {{ hub.label }}
                </option>
              </select>
            </div>
          </div>

          <!-- Transport Selection -->
          <div>
            <label class="mb-2 block text-xs font-semibold text-[#111315]">
              Transport &amp; Mountain Vehicle
            </label>
            <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                v-for="mode in TRANSPORT_MODES"
                :key="mode.id"
                type="button"
                @click="transportMode = mode.id"
                class="rounded-2xl border p-3.5 text-left transition"
                :class="
                  transportMode === mode.id
                    ? 'border-[#111315] bg-white shadow-sm'
                    : 'border-[#E5E7EB] bg-white/60 hover:bg-white'
                "
              >
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-bold text-[#111315]">{{ mode.label }}</span>
                  <span
                    class="h-2.5 w-2.5 rounded-full"
                    :class="transportMode === mode.id ? 'bg-[#111315]' : 'bg-[#D1D5DB]'"
                  ></span>
                </div>
                <p class="mt-1 text-[11px] text-[#6B7280]">{{ mode.note }}</p>
              </button>
            </div>
          </div>

          <!-- Stay Tier -->
          <div>
            <label class="mb-2 block text-xs font-semibold text-[#111315]">
              Stay Comfort Tier
            </label>
            <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <button
                v-for="tier in STAY_TIERS"
                :key="tier.id"
                type="button"
                @click="stayTier = tier.id"
                class="rounded-2xl border p-3.5 text-left transition"
                :class="
                  stayTier === tier.id
                    ? 'border-[#111315] bg-white shadow-sm'
                    : 'border-[#E5E7EB] bg-white/60 hover:bg-white'
                "
              >
                <p class="text-xs font-bold text-[#111315]">{{ tier.label }}</p>
                <p class="mt-0.5 text-[11px] text-[#6B7280]">{{ tier.desc }}</p>
              </button>
            </div>
          </div>

          <!-- Nights & Travelers Sliders + Season -->
          <div class="grid grid-cols-1 gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-4 sm:grid-cols-2">
            <div>
              <div class="flex items-center justify-between text-xs font-semibold text-[#111315]">
                <span>Duration</span>
                <span>{{ nights }} Nights / {{ nights + 1 }} Days</span>
              </div>
              <input
                v-model.number="nights"
                type="range"
                min="2"
                max="10"
                class="mt-2.5 w-full accent-[#111315]"
              />
              <div class="mt-1 flex justify-between text-[10px] text-[#9CA3AF]">
                <span>2 Nights</span>
                <span>10 Nights</span>
              </div>
            </div>

            <div>
              <div class="flex items-center justify-between text-xs font-semibold text-[#111315]">
                <span>Travelers</span>
                <span>{{ travelers }} {{ travelers === 1 ? 'Guest' : 'Guests' }}</span>
              </div>
              <input
                v-model.number="travelers"
                type="range"
                min="1"
                max="16"
                class="mt-2.5 w-full accent-[#111315]"
              />
              <div class="mt-1 flex justify-between text-[10px] text-[#9CA3AF]">
                <span>1 Solo</span>
                <span>16 Group (8% off)</span>
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-3 border-t border-[#F0F1F3] pt-3 sm:col-span-2">
              <div class="flex items-center gap-2">
                <span class="text-xs font-semibold text-[#111315]">Season:</span>
                <button
                  type="button"
                  @click="seasonMode = 'regular'"
                  class="rounded-full px-3 py-1 text-[11px] font-semibold transition"
                  :class="seasonMode === 'regular' ? 'bg-[#111315] text-white' : 'bg-[#F3F4F6] text-[#5E656E]'"
                >
                  Off-Peak
                </button>
                <button
                  type="button"
                  @click="seasonMode = 'peak'"
                  class="rounded-full px-3 py-1 text-[11px] font-semibold transition"
                  :class="seasonMode === 'peak' ? 'bg-[#111315] text-white' : 'bg-[#F3F4F6] text-[#5E656E]'"
                >
                  Snow / Summer Peak
                </button>
              </div>

              <label class="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#374151]">
                <input
                  v-model="includeBonfireDinner"
                  type="checkbox"
                  class="h-4 w-4 rounded accent-[#111315]"
                />
                Bonfire &amp; Local Pahadi Dinner
              </label>
            </div>
          </div>
        </div>

        <!-- Live Estimate Summary Card -->
        <div class="flex flex-col justify-between rounded-[24px] bg-[#111315] p-6 text-white lg:col-span-5">
          <div>
            <div class="flex items-center justify-between gap-3">
              <span class="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-amber-300">
                {{ selectedDest.state }}
              </span>
              <span class="text-xs text-white/70">Altitude {{ selectedDest.altitude }}</span>
            </div>

            <h3 class="mt-4 text-xl font-bold sm:text-2xl">{{ selectedDest.name }}</h3>
            <p class="mt-1.5 text-xs leading-relaxed text-white/70">
              {{ selectedDest.tagline }}
            </p>

            <div class="mt-5 space-y-2.5 border-y border-white/15 py-4 text-xs">
              <div class="flex justify-between">
                <span class="text-white/65">Boarding &amp; Route</span>
                <span class="font-semibold">{{ selectedHub.label }} ({{ selectedHub.driveHint }})</span>
              </div>
              <div class="flex justify-between">
                <span class="text-white/65">Vehicle</span>
                <span class="font-semibold">{{ selectedTransport.label }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-white/65">Stay &amp; Duration</span>
                <span class="font-semibold">{{ selectedStay.label }} · {{ nights }}N/{{ nights + 1 }}D</span>
              </div>
              <div class="flex justify-between">
                <span class="text-white/65">Per Person Estimate</span>
                <span class="font-bold text-amber-300">{{ formatINR(perPersonEstimate) }}</span>
              </div>
            </div>

            <div
              v-if="isHighAltitude"
              class="mt-4 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-3.5 py-2.5 text-[11px] leading-relaxed text-amber-100"
            >
              High-altitude circuit ({{ selectedDest.altitude }}): Includes complimentary portable oxygen
              cylinder, Inner Line permit assistance, and acclimatization pacing.
            </div>
          </div>

          <div class="mt-6">
            <div class="flex items-end justify-between">
              <div>
                <span class="block text-[11px] text-white/60">
                  Total Group Quote ({{ travelers }} {{ travelers === 1 ? 'Guest' : 'Guests' }})
                </span>
                <span class="text-3xl font-bold tracking-tight">
                  {{ formatINR(groupTotal) }}
                </span>
              </div>
              <div class="text-right">
                <span class="block text-[11px] text-white/60">Advance Needed</span>
                <span class="text-sm font-bold text-emerald-400">
                  Zero Upfront
                </span>
              </div>
            </div>

            <button
              type="button"
              @click="handleReserveCustom"
              class="mt-5 w-full rounded-full bg-white py-3.5 text-sm font-semibold text-[#111315] transition hover:bg-neutral-100"
            >
              Send Inquiry
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
