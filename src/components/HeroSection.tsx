import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, Download } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import { downloadVerifiedCv } from '../utils/generateCv';

interface HeroSectionProps {
  theme: 'light' | 'dark';
  onExploreWork: () => void;
  onAboutMe: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  theme,
  onExploreWork,
  onAboutMe,
}) => {
  const { identity } = portfolioConfig;
  const [titleIndex, setTitleIndex] = useState(0);
  const [imgSrc, setImgSrc] = useState(identity.portraitSrc);

  const heroRef = useRef<HTMLElement>(null);
  const titleTextRef = useRef<HTMLSpanElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  // Initial staggered entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from(portraitRef.current, {
        y: 28,
        opacity: 0,
        duration: 1.0,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Rotating professional title animation
  useEffect(() => {
    const interval = setInterval(() => {
      if (!titleTextRef.current) return;
      gsap.to(titleTextRef.current, {
        y: -14,
        opacity: 0,
        duration: 0.28,
        ease: 'power2.in',
        onComplete: () => {
          setTitleIndex((prev) => (prev + 1) % identity.heroTitles.length);
          if (titleTextRef.current) {
            gsap.fromTo(
              titleTextRef.current,
              { y: 16, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.38, ease: 'power3.out' }
            );
          }
        },
      });
    }, 2400);

    return () => clearInterval(interval);
  }, [identity.heroTitles.length]);

  const isLight = theme === 'light';
  const currentTitle = identity.heroTitles[titleIndex];

  return (
    <section
      id="hero"
      ref={heroRef}
      className={`relative min-h-screen pt-20 pb-8 flex flex-col justify-between overflow-hidden theme-transition ${
        isLight ? 'bg-[#f4f4f2] text-neutral-950' : 'bg-[#111316] text-neutral-50'
      }`}
    >
      {/* Subtle atmospheric radial glow in dark mode */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          isLight ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          background:
            'radial-gradient(circle at 72% 45%, rgba(255,255,255,0.08) 0%, rgba(17,19,22,0) 55%)',
        }}
      />

      {/* Main 2-column editorial grid */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6 py-6">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Top Status Pill */}
          <div
            className={`hero-stagger inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border mb-6 theme-transition ${
              isLight
                ? 'border-black/12 bg-black/[0.03] text-neutral-700'
                : 'border-white/15 bg-white/[0.04] text-neutral-300'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>{identity.badgeText}</span>
          </div>

          {/* Large Intro Headline */}
          <h1 className="hero-stagger font-display text-4xl sm:text-6xl xl:text-[64px] font-semibold tracking-[-0.035em] leading-[1.06]">
            <span className="block">{identity.heroGreeting}</span>
            <span className="block mt-1">{identity.heroLead}</span>
          </h1>

          {/* Signature Animated Title Container */}
          <div className="hero-stagger mt-4 sm:mt-5">
            <div
              className={`inline-flex items-center px-5 sm:px-7 py-3 sm:py-4 rounded-2xl border-[1.5px] theme-transition transition-[width] duration-500 ease-out overflow-hidden ${
                isLight
                  ? 'border-black/20 bg-white/75 shadow-[0_8px_30px_rgba(0,0,0,0.04)]'
                  : 'border-white/25 bg-white/[0.05] shadow-[0_12px_36px_rgba(0,0,0,0.35)]'
              }`}
            >
              <span
                ref={titleTextRef}
                className="font-display text-2xl sm:text-4xl xl:text-[42px] font-bold tracking-[-0.03em] whitespace-nowrap inline-block"
              >
                {currentTitle}
              </span>
            </div>
          </div>

          {/* Supporting Copy */}
          <p
            className={`hero-stagger mt-6 max-w-xl text-sm sm:text-base leading-relaxed theme-transition ${
              isLight ? 'text-neutral-600' : 'text-neutral-400'
            }`}
          >
            {identity.heroSupporting}
          </p>

          {/* CTA Row */}
          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onExploreWork}
              className={`group inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-medium transition-all cursor-pointer ${
                isLight
                  ? 'bg-neutral-950 text-white hover:bg-neutral-800'
                  : 'bg-white text-neutral-950 hover:bg-neutral-200'
              }`}
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={onAboutMe}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium border transition-colors cursor-pointer ${
                isLight
                  ? 'border-black/15 text-neutral-800 hover:bg-black/5'
                  : 'border-white/18 text-neutral-200 hover:bg-white/8'
              }`}
            >
              <span>About Me</span>
            </button>

            <button
              type="button"
              onClick={downloadVerifiedCv}
              className={`inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                isLight
                  ? 'text-neutral-600 hover:text-neutral-950'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV</span>
            </button>
          </div>
        </div>

        {/* Right Column: Studio Portrait */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end items-end relative">
          <div
            ref={portraitRef}
            className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-[440px] flex justify-center"
          >
            <img
              src={imgSrc}
              alt={`${identity.fullName} — Studio Portrait`}
              onError={() => {
                if (imgSrc !== identity.portraitFallbackSrc) {
                  setImgSrc(identity.portraitFallbackSrc);
                }
              }}
              className="w-full h-auto max-h-[540px] object-contain object-bottom select-none drop-shadow-[0_20px_40px_rgba(0,0,0,0.22)]"
            />

            {/* Bottom edge blend */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-20 theme-transition ${
                isLight
                  ? 'bg-gradient-to-t from-[#f4f4f2] via-[#f4f4f2]/70 to-transparent'
                  : 'bg-gradient-to-t from-[#111316] via-[#111316]/75 to-transparent'
              }`}
            />

            {/* Floating Caption Badge matching reference */}
            <div
              className={`absolute left-2 sm:left-4 bottom-8 px-3.5 py-2 rounded-xl border backdrop-blur-md text-xs font-medium shadow-lg theme-transition ${
                isLight
                  ? 'bg-neutral-900/90 border-black/15 text-white'
                  : 'bg-white/10 border-white/15 text-neutral-100'
              }`}
            >
              {identity.tagline}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Status Strip */}
      <div
        className={`relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4 border-t flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.12em] theme-transition ${
          isLight ? 'border-black/8 text-neutral-500' : 'border-white/10 text-neutral-400'
        }`}
      >
        <span>Available for work</span>
        <span className="hidden sm:inline">{identity.location}</span>
        <button
          type="button"
          onClick={onExploreWork}
          className="inline-flex items-center gap-1.5 hover:opacity-100 opacity-80 transition-opacity cursor-pointer"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="w-3 h-3" />
        </button>
      </div>
    </section>
  );
};
