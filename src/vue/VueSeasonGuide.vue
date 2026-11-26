<script setup>
import { ref, computed } from 'vue';
import { DESTINATIONS, formatINR } from '../data/travelData';

const emit = defineEmits(['selectDestination']);

const MONTHS = [
  { id: 'jan', label: 'Jan', season: 'Peak Snowfall', temp: '-4°C to 8°C', passes: 'Atal Tunnel Open · Kunzum Closed', ids: ['manali', 'shimla', 'auli', 'mussoorie'] },
  { id: 'feb', label: 'Feb', season: 'Fresh Powder & Skiing', temp: '-2°C to 10°C', passes: 'Auli Ski Slopes Active · Solang Snow', ids: ['auli', 'manali', 'shimla', 'nainital'] },
  { id: 'mar', label: 'Mar', season: 'Spring Blossom', temp: '6°C to 18°C', passes: 'All Lower Valleys Clear · Rafting Peak', ids: ['rishikesh', 'dharamshala', 'kasol', 'mussoorie'] },
  { id: 'apr', label: 'Apr', season: 'Pleasant Escape', temp: '10°C to 22°C', passes: 'All Himachal & Kumaon Highways Smooth', ids: ['nainital', 'shimla', 'dharamshala', 'manali'] },
  { id: 'may', label: 'May', season: 'Summer & Yatra Open', temp: '12°C to 24°C', passes: 'Kedarnath & Spiti Circuits Open', ids: ['spiti', 'kedarnath', 'manali', 'nainital'] },
  { id: 'jun', label: 'Jun', season: 'High Passes Clear', temp: '14°C to 25°C', passes: 'Kunzum La & Chandratal Open', ids: ['spiti', 'kedarnath', 'kasol', 'auli'] },
  { id: 'jul', label: 'Jul', season: 'Alpine Blooms', temp: '13°C to 22°C', passes: 'Valley of Flowers Peak · Watch Rain Alerts', ids: ['auli', 'spiti', 'dharamshala', 'mussoorie'] },
  { id: 'aug', label: 'Aug', season: 'Misty Orchards', temp: '13°C to 22°C', passes: 'Trans-Himalayan Spiti Rain-Shadow Ideal', ids: ['spiti', 'auli', 'shimla', 'nainital'] },
  { id: 'sep', label: 'Sep', season: 'Crystal Clear Skies', temp: '9°C to 20°C', passes: 'Best Photography & Post-Monsoon Trails', ids: ['kedarnath', 'spiti', 'rishikesh', 'kasol'] },
  { id: 'oct', label: 'Oct', season: 'Golden Autumn', temp: '5°C to 18°C', passes: 'All Circuits Open · Festive Family Rush', ids: ['nainital', 'kedarnath', 'manali', 'dharamshala'] },
  { id: 'nov', label: 'Nov', season: 'Early Frost & Serenity', temp: '2°C to 15°C', passes: 'Chandratal Closes · Valley Resorts Cozy', ids: ['rishikesh', 'mussoorie', 'dharamshala', 'nainital'] },
  { id: 'dec', label: 'Dec', season: 'Winter Wonderland', temp: '-3°C to 10°C', passes: 'White Christmas & New Year Snow Trips', ids: ['manali', 'shimla', 'auli', 'mussoorie'] },
];

const activeMonthId = ref('dec');

const currentMonth = computed(
  () => MONTHS.find((m) => m.id === activeMonthId.value) || MONTHS[11]
);

const recommendedDestinations = computed(() =>
  currentMonth.value.ids
    .map((id) => DESTINATIONS.find((d) => d.id === id))
    .filter(Boolean)
);
</script>

<template>
  <section class="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-14">
    <div class="rounded-[28px] border border-[#E5E7EB] bg-white p-5 shadow-card sm:rounded-[34px] sm:p-8">
      <div class="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span class="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
            Vue 3 Seasonal &amp; Pass Advisor
          </span>
          <h2 class="mt-1.5 text-2xl font-semibold tracking-[-0.025em] text-[#111315] sm:text-3xl">
            When are you planning to visit?
          </h2>
        </div>

        <div class="flex flex-wrap items-center gap-2 text-xs">
          <span class="rounded-full bg-[#F4F5F7] px-3.5 py-1.5 font-semibold text-[#111315]">
            {{ currentMonth.season }} · {{ currentMonth.temp }}
          </span>
          <span class="rounded-full bg-emerald-50 px-3.5 py-1.5 font-semibold text-emerald-800">
            {{ currentMonth.passes }}
          </span>
        </div>
      </div>

      <!-- Month Selector Strip -->
      <div class="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1">
        <button
          v-for="m in MONTHS"
          :key="m.id"
          type="button"
          @click="activeMonthId = m.id"
          class="shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition"
          :class="
            activeMonthId === m.id
              ? 'bg-[#111315] text-white shadow-sm'
              : 'border border-[#E5E7EB] bg-[#FAFAFB] text-[#5E656E] hover:border-[#111315]/40'
          "
        >
          {{ m.label }}
        </button>
      </div>

      <!-- Recommended Destinations for Selected Month -->
      <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <button
          v-for="dest in recommendedDestinations"
          :key="dest.id"
          type="button"
          @click="emit('selectDestination', dest)"
          class="group flex flex-col overflow-hidden rounded-[22px] border border-[#E5E7EB] bg-[#FAFAFB] text-left transition hover:-translate-y-0.5 hover:bg-white hover:shadow-lg"
        >
          <div class="relative h-36 w-full overflow-hidden">
            <img
              :src="dest.image"
              :alt="dest.name"
              class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span class="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
              {{ dest.regionTag }}
            </span>
          </div>
          <div class="flex flex-1 flex-col justify-between p-4">
            <div>
              <h3 class="text-sm font-bold text-[#111315]">{{ dest.name }}</h3>
              <p class="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#6B7280]">
                {{ dest.tagline }}
              </p>
            </div>
            <div class="mt-3 flex items-center justify-between border-t border-[#E5E7EB] pt-2.5 text-xs">
              <span class="font-bold text-[#111315]">From {{ formatINR(dest.priceFrom) }}</span>
              <span class="font-semibold text-amber-700 group-hover:underline">Explore →</span>
            </div>
          </div>
        </button>
      </div>
    </div>
  </section>
</template>
