import React from 'react';
import { Compass, Users, ShieldCheck } from 'lucide-react';

const VALUE_PROPS = [
  {
    icon: Compass,
    title: 'Ease of travel',
    description:
      'Seamless Delhi & Chandigarh Volvo/cab pickups, hotel check-ins, and all hill-state permits handled by one team.',
  },
  {
    icon: Users,
    title: 'Local Staff Help',
    description:
      'Born-and-raised Himachali & Garhwali trip captains who unlock hidden viewpoints, cafés, and authentic culture.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe and reliable',
    description:
      'Mountain-certified drivers, oxygen-equipped SUVs for high passes, 24/7 route support, and transparent INR pricing.',
  },
];

export default function ValuePropsSection() {
  return (
    <section className="mx-auto max-w-[1200px] border-y border-[#E5E7EB]/80 px-5 py-14 sm:px-8 sm:py-16">
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
        {VALUE_PROPS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4F5F7] text-[#111315]">
                <Icon className="h-5 w-5 stroke-[1.8]" />
              </div>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-[#111315]">
                {item.title}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#6B7280]">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
