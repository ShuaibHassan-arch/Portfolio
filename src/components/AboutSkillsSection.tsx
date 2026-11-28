import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, MapPin, Sparkles, Terminal } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

gsap.registerPlugin(ScrollTrigger);

export const AboutSkillsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { identity, skills } = portfolioConfig;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 22,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about-skills"
      ref={sectionRef}
      className="relative bg-[#0d0f12] text-neutral-100 py-24 sm:py-28 border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Identity & Education */}
          <div className="lg:col-span-5 space-y-6 about-reveal">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-neutral-400">
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
              <span>About &amp; Technical Profile</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-tight text-white">
              {identity.fullName}
            </h2>

            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
              Known as <span className="text-neutral-200 font-medium">{identity.displayName}</span>, I am an{' '}
              {identity.education.status.toLowerCase()} combining core programming fundamentals with modern AI-assisted workflows.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/8">
                <GraduationCap className="w-5 h-5 text-neutral-300 mt-0.5 shrink-0" />
                <div>
                  <div className="text-sm font-medium text-white">{identity.education.degree}</div>
                  <div className="text-xs text-neutral-400 mt-0.5">
                    {identity.education.university} • Currently Studying
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/8">
                <MapPin className="w-5 h-5 text-neutral-300 mt-0.5 shrink-0" />
                <div>
                  <div className="text-sm font-medium text-white">{identity.location}</div>
                  <div className="text-xs text-neutral-400 mt-0.5">{identity.tagline}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Skills Breakdown */}
          <div className="lg:col-span-7 space-y-8 about-reveal">
            {/* Advanced */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#13161b] border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase tracking-[0.14em] text-neutral-400">
                  Advanced Proficiency
                </span>
                <Terminal className="w-4 h-4 text-neutral-500" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skills.advanced.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-4 rounded-xl bg-white/[0.03] border border-white/8"
                  >
                    <div className="font-display text-lg font-semibold text-white">
                      {skill.name}
                    </div>
                    <p className="text-xs text-neutral-400 mt-1">{skill.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Intermediate */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#13161b] border border-white/10">
              <div className="text-xs uppercase tracking-[0.14em] text-neutral-400 mb-4">
                Intermediate Proficiency
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {skills.intermediate.map((skill) => (
                  <div
                    key={skill.name}
                    className="px-4 py-3 rounded-xl bg-white/[0.025] border border-white/8"
                  >
                    <div className="font-display text-sm font-semibold text-white">
                      {skill.name}
                    </div>
                    <div className="text-[11px] text-neutral-400 mt-0.5 leading-snug">
                      {skill.note}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Expertise */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#13161b] border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase tracking-[0.14em] text-neutral-400">
                  Additional Expertise &amp; Focus Areas
                </span>
                <Sparkles className="w-4 h-4 text-neutral-500" />
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.additional.map((item) => (
                  <span
                    key={item}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/[0.04] border border-white/10 text-neutral-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
