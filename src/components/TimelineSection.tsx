import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioConfig } from '../config/portfolioConfig';

gsap.registerPlugin(ScrollTrigger);

export const TimelineSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const entries = portfolioConfig.timeline;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.timeline-card');
      cards.forEach((card, idx) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 52%',
          end: 'bottom 52%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });

        gsap.from(card, {
          y: 20,
          duration: 0.6,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current = entries[activeIndex] || entries[0];

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="relative bg-[#0c0e11] text-neutral-100 py-24 sm:py-32 border-t border-white/8"
    >
      {/* Subtle warm atmospheric glow on the left matching frames 00:13 - 00:14 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 45%, rgba(212, 165, 116, 0.08) 0%, rgba(12,14,17,0) 52%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs text-neutral-400">
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
              <span>My story</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-white">
              Let’s go back in time.
            </h2>

            {/* Oversized Year / Stage Typography */}
            <div className="pt-4">
              <div className="font-display text-6xl sm:text-7xl xl:text-[88px] font-bold tracking-[-0.04em] leading-none text-white transition-all duration-300">
                {current.year}
              </div>
              <div className="mt-4 flex items-center gap-4 text-xs text-neutral-400 uppercase tracking-[0.12em]">
                <span>{current.dateLabel}</span>
                <span>•</span>
                <span>
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(entries.length).padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>

          {/* Right Scrollable Milestone Column */}
          <div className="lg:col-span-7 divide-y divide-white/10">
            {entries.map((entry, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={entry.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`timeline-card py-8 first:pt-0 transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-neutral-400 mb-2">
                    <span>{entry.dateLabel}</span>
                    {entry.isConfigurableDate && (
                      <span className="px-2 py-0.5 rounded-full border border-white/10 text-[10px] text-neutral-500 normal-case tracking-normal">
                        Configurable in portfolioConfig
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white">
                    {entry.title}
                  </h3>
                  <div className="text-xs font-medium text-neutral-400 mt-1">
                    {entry.subtitle}
                  </div>
                  <p className="mt-3 text-sm text-neutral-300 leading-relaxed max-w-xl">
                    {entry.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
