import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check } from 'lucide-react';
import { DoorConfig, DoorId, portfolioConfig } from '../config/portfolioConfig';

gsap.registerPlugin(ScrollTrigger);

interface DoorsSectionProps {
  onOpenDoor: (doorId: DoorId) => void;
}

export const DoorsSection: React.FC<DoorsSectionProps> = ({ onOpenDoor }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activePreview, setActivePreview] = useState<DoorId | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.doors-heading', {
        y: 24,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.door-column', {
        y: 32,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  const previewDoor: DoorConfig | undefined = portfolioConfig.doors.find(
    (d) => d.id === activePreview
  );

  return (
    <section
      id="doors"
      ref={sectionRef}
      className="relative min-h-screen bg-[#0f1215] text-white py-24 sm:py-28 flex flex-col justify-center overflow-hidden border-t border-white/8"
    >
      {/* Subtle atmospheric glow behind doors */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: previewDoor
            ? `radial-gradient(circle at 50% 55%, ${previewDoor.accentGlow} 0%, rgba(15,18,21,0) 62%)`
            : 'radial-gradient(circle at 50% 52%, rgba(255,255,255,0.05) 0%, rgba(15,18,21,0) 60%)',
        }}
      />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="doors-heading text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white">
            Magic happens behind the doors
          </h2>
          <p className="mt-3 text-sm text-neutral-400">
            Hover or tap a door to peek inside, then step through to explore the work.
          </p>
        </div>

        {/* 4 Arched Doors Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7 lg:gap-8 items-end max-w-6xl mx-auto">
          {portfolioConfig.doors.map((door) => {
            const isOpen = activePreview === door.id;
            const isDimmed = activePreview !== null && !isOpen;

            return (
              <div
                key={door.id}
                className={`door-column flex flex-col items-center transition-opacity duration-300 ${
                  isDimmed ? 'opacity-55' : 'opacity-100'
                }`}
              >
                <button
                  type="button"
                  onMouseEnter={() => setActivePreview(door.id)}
                  onMouseLeave={() => setActivePreview(null)}
                  onFocus={() => setActivePreview(door.id)}
                  onClick={() => onOpenDoor(door.id)}
                  aria-label={`Open ${door.title} door`}
                  data-open={isOpen ? 'true' : 'false'}
                  className="door-group door-stage group relative block w-full max-w-[230px] aspect-[1/1.78] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-t-full"
                >
                  {/* Outer Door Casing */}
                  <div
                    className="door-frame w-full h-full p-[6px] sm:p-[8px]"
                    style={{ backgroundColor: door.frameColor }}
                  >
                    {/* Pitch-black interior revealed when door swings */}
                    <div className="door-interior flex flex-col items-center justify-end pb-8 px-3">
                      <span className="text-[10px] uppercase tracking-[0.18em] text-neutral-400 mb-1">
                        Enter
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-white">
                        <span>Explore</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>

                    {/* Swinging Door Leaf */}
                    <div
                      className="door-leaf flex flex-col items-center justify-between pt-8 sm:pt-10 pb-5 px-4 sm:px-5"
                      style={{ backgroundColor: door.color }}
                    >
                      {/* Brass Nameplate */}
                      <div className="brass-plaque w-[78%] py-1.5 px-2 rounded-[4px] text-center">
                        <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.08em] text-neutral-950 truncate">
                          {door.navLabel}
                        </div>
                        <div className="text-[8px] font-semibold text-neutral-800/80">
                          {door.number}
                        </div>
                      </div>

                      {/* Upper Arched Recessed Panel */}
                      <div className="door-panel-arch w-[76%] h-[34%] border border-black/20 bg-black/10" />

                      {/* Brass Door Knob */}
                      <div className="w-full flex justify-end pr-1 my-1">
                        <div className="brass-knob w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full" />
                      </div>

                      {/* Lower Rectangular Recessed Panel */}
                      <div className="door-panel-rect w-[76%] h-[26%] rounded-[3px] border border-black/20 bg-black/10" />
                    </div>
                  </div>
                </button>

                {/* Mobile / Accessibility Label below door */}
                <div className="mt-4 text-center">
                  <div className="text-xs sm:text-sm font-medium text-neutral-200">
                    {door.title}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contextual Reveal Panel (visible when hovering/focusing a door, matching frame 00:05 & 00:12) */}
        <div className="mt-10 min-h-[140px] flex items-center justify-center">
          {previewDoor ? (
            <div className="w-full max-w-3xl rounded-2xl bg-white/[0.04] border border-white/12 px-6 py-5 backdrop-blur-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6 transition-all duration-300">
              <div className="space-y-1.5 max-w-md">
                <div className="text-[11px] uppercase tracking-[0.14em] text-neutral-400">
                  Door {previewDoor.number} • {previewDoor.title}
                </div>
                <p className="text-sm text-neutral-200 leading-relaxed">
                  {previewDoor.tagline}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenDoor(previewDoor.id)}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:underline cursor-pointer"
                >
                  <span>Step behind this door</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-neutral-300">
                {previewDoor.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 text-white" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="text-xs text-neutral-500 tracking-wide">
              Select any door to view its dedicated projects and capabilities.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
