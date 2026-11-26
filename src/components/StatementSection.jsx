import React from 'react';

export default function StatementSection() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-16 text-center sm:px-8 sm:py-24 lg:py-28">
      <h2 className="text-3xl font-medium leading-[1.35] tracking-[-0.025em] text-[#111315] sm:text-5xl sm:leading-[1.3] lg:text-[54px] lg:leading-[1.28]">
        Take the step and explore{' '}
        <span className="mx-1 inline-block h-9 w-20 translate-y-1.5 overflow-hidden rounded-full border border-black/10 align-baseline shadow-sm sm:mx-2 sm:h-12 sm:w-28 sm:translate-y-2">
          <img
            src="https://images.unsplash.com/photo-1706963336286-029a26cd7810?auto=format&fit=crop&w=500&q=80"
            alt="Himalayan river valley"
            className="h-full w-full object-cover"
          />
        </span>{' '}
        the
        <br className="hidden sm:block" /> Himalayas{' '}
        <span className="mx-1 inline-block h-9 w-20 translate-y-1.5 overflow-hidden rounded-full border border-black/10 align-baseline shadow-sm sm:mx-2 sm:h-12 sm:w-28 sm:translate-y-2">
          <img
            src="https://images.unsplash.com/photo-1781875394545-3269d093ef5a?auto=format&fit=crop&w=500&q=80"
            alt="Alpine lake in Spiti"
            className="h-full w-full object-cover"
          />
        </span>{' '}
        waiting for you.
      </h2>

      <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[#6B7280] sm:text-base">
        Traveling changes you. You cross snow-dusted Himachal passes, wake to Garhwal temple bells,
        meet warm mountain hosts, and return with stories for life.
      </p>
    </section>
  );
}
