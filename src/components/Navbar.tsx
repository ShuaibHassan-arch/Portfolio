import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { DoorId, portfolioConfig } from '../config/portfolioConfig';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  activeDoor: DoorId | null;
  activeSection: string;
  onSelectDoor: (doorId: DoorId) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  activeDoor,
  activeSection,
  onSelectDoor,
  onNavigateSection,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pktTime, setPktTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Karachi',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setPktTime(formatted);
      } catch {
        setPktTime('');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30_000);
    return () => clearInterval(timer);
  }, []);

  const isDarkSurface = theme === 'dark' || activeDoor !== null || activeSection !== 'hero';

  const handleSectionClick = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  const handleDoorClick = (doorId: DoorId) => {
    setMobileOpen(false);
    onSelectDoor(doorId);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 theme-transition backdrop-blur-md border-b ${
        isDarkSurface
          ? 'bg-[#101215]/85 border-white/10 text-neutral-100'
          : 'bg-[#f4f4f2]/85 border-black/8 text-neutral-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
        {/* Monogram Logo */}
        <button
          type="button"
          onClick={() => handleSectionClick('hero')}
          aria-label="Go to Home"
          className={`w-8 h-8 rounded-lg flex items-center justify-center font-display font-bold text-sm tracking-tight transition-transform hover:scale-105 cursor-pointer ${
            isDarkSurface
              ? 'bg-white text-neutral-950'
              : 'bg-neutral-900 text-white'
          }`}
        >
          SH
        </button>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6 text-[13px] font-medium">
          <button
            type="button"
            onClick={() => handleSectionClick('hero')}
            className={`cursor-pointer transition-opacity hover:opacity-100 py-1 ${
              !activeDoor && activeSection === 'hero'
                ? 'opacity-100 underline underline-offset-8 decoration-1'
                : 'opacity-65'
            }`}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => handleSectionClick('about-skills')}
            className={`cursor-pointer transition-opacity hover:opacity-100 py-1 ${
              !activeDoor && activeSection === 'about-skills'
                ? 'opacity-100 underline underline-offset-8 decoration-1'
                : 'opacity-65'
            }`}
          >
            About &amp; Skills
          </button>

          {portfolioConfig.doors.map((door) => (
            <button
              key={door.id}
              type="button"
              onClick={() => handleDoorClick(door.id)}
              className={`cursor-pointer transition-opacity hover:opacity-100 py-1 ${
                activeDoor === door.id
                  ? 'opacity-100 underline underline-offset-8 decoration-1'
                  : 'opacity-65'
              }`}
            >
              {door.navLabel}
            </button>
          ))}

          <button
            type="button"
            onClick={() => handleSectionClick('timeline')}
            className={`cursor-pointer transition-opacity hover:opacity-100 py-1 ${
              !activeDoor && activeSection === 'timeline'
                ? 'opacity-100 underline underline-offset-8 decoration-1'
                : 'opacity-65'
            }`}
          >
            My story
          </button>

          <button
            type="button"
            onClick={() => handleSectionClick('contact')}
            className={`cursor-pointer transition-opacity hover:opacity-100 py-1 ${
              !activeDoor && activeSection === 'contact'
                ? 'opacity-100 underline underline-offset-8 decoration-1'
                : 'opacity-65'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Right Status + Theme Toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 text-[11px] tracking-wide opacity-70">
            <span>Location: Pakistan</span>
            {pktTime && (
              <>
                <span aria-hidden="true">•</span>
                <span>{pktTime}</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark hero' : 'Switch to light hero'}
            title={theme === 'light' ? 'Switch to dark appearance' : 'Switch to light appearance'}
            className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
              isDarkSurface
                ? 'border-white/15 bg-white/5 hover:bg-white/12 text-neutral-100'
                : 'border-black/12 bg-black/5 hover:bg-black/10 text-neutral-800'
            }`}
          >
            {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className={`lg:hidden w-8 h-8 rounded-lg flex items-center justify-center border cursor-pointer ${
              isDarkSurface
                ? 'border-white/15 bg-white/5 text-white'
                : 'border-black/12 bg-black/5 text-neutral-900'
            }`}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className={`lg:hidden border-t px-4 py-4 space-y-2 ${
            isDarkSurface
              ? 'bg-[#101215] border-white/10 text-neutral-100'
              : 'bg-[#f4f4f2] border-black/10 text-neutral-900'
          }`}
        >
          <button
            type="button"
            onClick={() => handleSectionClick('hero')}
            className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium hover:bg-white/10"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleSectionClick('about-skills')}
            className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium hover:bg-white/10"
          >
            About &amp; Skills
          </button>
          <div className="pt-1 pb-1 border-y border-current/10 space-y-1">
            <div className="px-3 text-[11px] uppercase tracking-wider opacity-50">Doors</div>
            {portfolioConfig.doors.map((door) => (
              <button
                key={door.id}
                type="button"
                onClick={() => handleDoorClick(door.id)}
                className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium hover:bg-white/10"
              >
                {door.title}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => handleSectionClick('timeline')}
            className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium hover:bg-white/10"
          >
            My story
          </button>
          <button
            type="button"
            onClick={() => handleSectionClick('contact')}
            className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium hover:bg-white/10"
          >
            Contact
          </button>
        </div>
      )}
    </header>
  );
};
