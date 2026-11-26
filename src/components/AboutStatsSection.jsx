import React from 'react';

const STATS = [
  { value: '98%', label: 'Customer Satisfaction' },
  { value: '45+', label: 'Himachal & UK Destinations' },
  { value: '180+', label: 'Experienced Local Guides' },
];

export default function AboutStatsSection() {
  return (
    <section id="about" className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-16">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
        {/* Left Tall Rounded Photo */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-[26px] bg-[#F3F4F6] shadow-card sm:rounded-[32px]">
            <img
              src="https://images.unsplash.com/photo-1730270191717-c1a5d0d63aed?auto=format&fit=crop&w=1000&q=80"
              alt="Serene Himalayan mountain lake in Himachal Pradesh"
              className="aspect-[4/4.6] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
        </div>

        {/* Right Copy + Divider Stats */}
        <div className="lg:col-span-7">
          <span className="inline-block rounded-full bg-[#F4F5F7] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#5E656E]">
            Born in Himachal Pradesh
          </span>
          <h2 className="mt-4 text-3xl font-semibold leading-[1.15] tracking-[-0.025em] text-[#111315] sm:text-4xl lg:text-[42px]">
            Traveling brings you closer to new places, people, and memories
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#6B7280] sm:text-base">
            Headquartered in Manali with operations hubs in Shimla and Dehradun, we craft safe,
            transparent, and deeply local journeys across Himachal Pradesh and Uttarakhand for
            Indian families, couples, and explorers.
          </p>

          <div className="mt-8 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center justify-between gap-6 py-5 sm:py-6"
              >
                <span className="text-3xl font-semibold tracking-tight text-[#111315] sm:text-4xl">
                  {stat.value}
                </span>
                <span className="text-right text-sm font-medium text-[#6B7280] sm:text-base">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
