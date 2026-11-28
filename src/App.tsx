import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DoorId } from './config/portfolioConfig';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSkillsSection } from './components/AboutSkillsSection';
import { DoorsSection } from './components/DoorsSection';
import { ProjectShowcaseView } from './components/ProjectShowcaseView';
import { TimelineSection } from './components/TimelineSection';
import { ContactSection, InquiryCategory } from './components/ContactSection';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [activeDoor, setActiveDoor] = useState<DoorId | null>(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#door-')) {
      const candidate = hash.replace('#door-', '') as DoorId;
      if (['ai-automation', 'software-dev', 'devops', 'web-vibe'].includes(candidate)) {
        return candidate;
      }
    }
    return null;
  });
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [preselectedCategory, setPreselectedCategory] = useState<InquiryCategory | undefined>();
  const [preselectedSubject, setPreselectedSubject] = useState<string | undefined>();

  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scrolling when on main portfolio view
  useEffect(() => {
    if (activeDoor !== null) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    const rafId = requestAnimationFrame(raf);

    lenis.on('scroll', ScrollTrigger.update);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [activeDoor]);

  // Track active section in main view
  useEffect(() => {
    if (activeDoor !== null) return;
    const ids = ['hero', 'about-skills', 'doors', 'timeline', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { threshold: 0.35 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [activeDoor]);

  // Sync browser history for door navigation
  useEffect(() => {
    const onPopState = (e: PopStateEvent) => {
      const state = e.state as { door?: DoorId | null; section?: string } | null;
      setActiveDoor(state?.door ?? null);
      if (!state?.door && state?.section) {
        setTimeout(() => {
          document.getElementById(state.section!)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleOpenDoor = (doorId: DoorId) => {
    setActiveDoor(doorId);
    window.history.pushState({ door: doorId }, '', `#door-${doorId}`);
  };

  const handleBackToDoors = () => {
    setActiveDoor(null);
    window.history.pushState({ door: null, section: 'doors' }, '', '#doors');
    setTimeout(() => {
      ScrollTrigger.refresh();
      document.getElementById('doors')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const handleNavigateSection = (sectionId: string) => {
    if (activeDoor !== null) {
      setActiveDoor(null);
      window.history.pushState({ door: null, section: sectionId }, '', `#${sectionId}`);
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target);
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleInquireIelts = () => {
    setPreselectedCategory('Other');
    setPreselectedSubject('IELTS Band 7.0 Mentoring Inquiry');
    handleNavigateSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#0c0e11]">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        activeDoor={activeDoor}
        activeSection={activeSection}
        onSelectDoor={handleOpenDoor}
        onNavigateSection={handleNavigateSection}
      />

      {activeDoor ? (
        <ProjectShowcaseView
          doorId={activeDoor}
          onBackToDoors={handleBackToDoors}
          onSwitchDoor={handleOpenDoor}
          onInquireIelts={handleInquireIelts}
        />
      ) : (
        <main>
          <HeroSection
            theme={theme}
            onExploreWork={() => handleNavigateSection('doors')}
            onAboutMe={() => handleNavigateSection('about-skills')}
          />
          <AboutSkillsSection />
          <DoorsSection onOpenDoor={handleOpenDoor} />
          <TimelineSection />
          <ContactSection
            preselectedCategory={preselectedCategory}
            preselectedSubject={preselectedSubject}
          />
          <Footer
            onSelectDoor={handleOpenDoor}
            onNavigateSection={handleNavigateSection}
          />
        </main>
      )}
    </div>
  );
};

export default App;
