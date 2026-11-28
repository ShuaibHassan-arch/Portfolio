import React from 'react';
import { ArrowUp } from 'lucide-react';
import { DoorId, portfolioConfig } from '../config/portfolioConfig';

interface FooterProps {
  onSelectDoor: (doorId: DoorId) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectDoor, onNavigateSection }) => {
  const { identity, contact, doors } = portfolioConfig;
  const currentYear = new Date().getFullYear();

  const socialEntries = [
    contact.email ? { label: 'Email', href: `mailto:${contact.email}` } : null,
    contact.github ? { label: 'GitHub', href: contact.github } : null,
    contact.linkedin ? { label: 'LinkedIn', href: contact.linkedin } : null,
    contact.instagram ? { label: 'Instagram', href: contact.instagram } : null,
    contact.whatsapp ? { label: 'WhatsApp', href: contact.whatsapp } : null,
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer className="bg-[#090b0d] text-neutral-300 border-t border-white/10 pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/8">
          {/* Col 1: Identity */}
          <div className="space-y-2">
            <div className="font-display text-base font-semibold text-white">
              {identity.fullName}
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              {identity.roleLine}
              <br />
              {identity.location}
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-2.5 text-xs">
            <div className="text-neutral-500 uppercase tracking-[0.12em] text-[10px]">
              Navigation
            </div>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('hero')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('about-skills')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About &amp; Skills
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('doors')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Doors
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('timeline')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  My story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Disciplines */}
          <div className="space-y-2.5 text-xs">
            <div className="text-neutral-500 uppercase tracking-[0.12em] text-[10px]">
              Behind the Doors
            </div>
            <ul className="space-y-2">
              {doors.map((door) => (
                <li key={door.id}>
                  <button
                    type="button"
                    onClick={() => onSelectDoor(door.id)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {door.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Connect / Back to top */}
          <div className="space-y-3 text-xs">
            <div className="text-neutral-500 uppercase tracking-[0.12em] text-[10px]">
              Connect
            </div>
            {socialEntries.length > 0 ? (
              <ul className="space-y-2">
                {socialEntries.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-neutral-500">
                Use the contact form above to reach out directly.
              </p>
            )}

            <button
              type="button"
              onClick={() => onNavigateSection('hero')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/12 bg-white/[0.03] hover:bg-white/10 text-neutral-200 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to top</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-[11px] text-neutral-500">
          <span>
            &copy; {currentYear} {identity.fullName}. All rights reserved.
          </span>
          <span>{identity.tagline}</span>
        </div>
      </div>
    </footer>
  );
};
