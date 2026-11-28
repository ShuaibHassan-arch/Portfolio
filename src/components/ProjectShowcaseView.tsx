import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { DoorConfig, DoorId, portfolioConfig } from '../config/portfolioConfig';
import { ProjectMockup } from './ProjectMockups';

interface ProjectShowcaseViewProps {
  doorId: DoorId;
  onBackToDoors: () => void;
  onSwitchDoor: (doorId: DoorId) => void;
  onInquireIelts: () => void;
}

export const ProjectShowcaseView: React.FC<ProjectShowcaseViewProps> = ({
  doorId,
  onBackToDoors,
  onSwitchDoor,
  onInquireIelts,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const door: DoorConfig =
    portfolioConfig.doors.find((d) => d.id === doorId) || portfolioConfig.doors[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    const ctx = gsap.context(() => {
      gsap.from('.showcase-enter', {
        y: 20,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, containerRef);

    return () => ctx.revert();
  }, [doorId]);

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#0e1013] text-neutral-100 pt-24 pb-32 relative"
    >
      {/* Subtle category atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background: `radial-gradient(circle at 70% 15%, ${door.accentGlow} 0%, rgba(14,16,19,0) 50%)`,
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Header */}
        <div className="showcase-enter max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-neutral-400 mb-3">
            <span>Door {door.number}</span>
            <span>•</span>
            <span>{door.title}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.035em] text-white">
            {door.title}
          </h1>

          <p className="mt-4 text-sm sm:text-base text-neutral-400 leading-relaxed">
            {door.intro}
          </p>
        </div>

        {/* Stacked Project Cards */}
        <div className="space-y-8">
          {door.projects.map((project) => {
            const isExpanded = expandedId === project.id;

            return (
              <article
                key={project.id}
                className="showcase-enter rounded-[24px] bg-[#15181d] border border-white/10 p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Left: Project Details */}
                  <div className="lg:col-span-6 space-y-5">
                    <div className="flex flex-wrap items-center gap-2.5 text-[11px] uppercase tracking-[0.12em]">
                      <span className="px-2.5 py-1 rounded-md bg-white/8 text-neutral-200 font-semibold">
                        {project.number}
                      </span>
                      <span className="text-neutral-400">{project.category}</span>
                      <span className="px-2.5 py-0.5 rounded-full border border-white/12 text-neutral-300">
                        {project.statusLabel}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-white">
                        {project.title}
                      </h2>
                      <p className="mt-1 text-sm text-neutral-400">{project.subtitle}</p>
                    </div>

                    <p className="text-sm text-neutral-300 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full text-xs bg-white/[0.04] border border-white/10 text-neutral-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : project.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-white/8 hover:bg-white/14 text-white transition-colors cursor-pointer"
                      >
                        <span>{isExpanded ? 'Hide Details' : 'Project Details'}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-neutral-300 hover:text-white"
                        >
                          <span>GitHub</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-neutral-300 hover:text-white"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    {/* Expandable Deep Dive */}
                    {isExpanded && (
                      <div className="pt-4 mt-4 border-t border-white/10 space-y-3 text-xs text-neutral-300 leading-relaxed">
                        <div>
                          <span className="text-neutral-400 uppercase tracking-wider text-[10px] block mb-0.5">
                            Overview
                          </span>
                          {project.overview}
                        </div>
                        <div>
                          <span className="text-neutral-400 uppercase tracking-wider text-[10px] block mb-0.5">
                            Purpose
                          </span>
                          {project.purpose}
                        </div>
                        <div>
                          <span className="text-neutral-400 uppercase tracking-wider text-[10px] block mb-0.5">
                            Approach
                          </span>
                          {project.approach}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right: Illustrative Device Mockup */}
                  <div className="lg:col-span-6 flex justify-center">
                    <ProjectMockup type={project.mockupType} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Quick Door Switcher */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-neutral-400">Explore other doors:</span>
          <div className="flex flex-wrap gap-2">
            {portfolioConfig.doors.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => onSwitchDoor(d.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  d.id === doorId
                    ? 'bg-white text-neutral-950 border-white'
                    : 'bg-white/[0.03] text-neutral-300 border-white/12 hover:bg-white/10'
                }`}
              >
                {d.number} • {d.navLabel}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Fixed Bottom-Left Floating Pill Button (matching frames 00:08 - 00:10) */}
      <button
        type="button"
        onClick={onBackToDoors}
        className="fixed bottom-6 left-6 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1a1e24]/95 hover:bg-[#232830] text-white text-xs font-medium border border-white/15 shadow-2xl backdrop-blur-md transition-all cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to the doors</span>
      </button>
    </div>
  );
};
