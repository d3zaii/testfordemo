import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PageRoute } from '../types';
import { STUDIO_INFO } from '../data/studioData';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const links: { id: PageRoute; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Studio' },
    { id: 'projects', label: 'Selected Works' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <footer className="border-t border-[#DDD6C8] bg-[#F2EEE6] text-[#1A1918]">
      <div className="mx-auto max-w-[1380px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="font-serif text-2xl tracking-[0.12em] text-[#1A1918]">
              {STUDIO_INFO.name}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#6A655D]">
              An architectural and interior design studio crafting quiet, climate-calibrated
              residences, cultural spaces, and boutique hospitality across Dubai and the UAE.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="mt-6 inline-flex items-center gap-2 border-b border-[#1A1918] pb-1 text-xs font-medium tracking-[0.12em] uppercase text-[#1A1918] transition-opacity duration-150 hover:opacity-70"
            >
              <span>Schedule a Studio Visit</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8C7355]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5">
              {links.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-sm text-[#2E2C29] transition-colors duration-150 hover:text-[#1A1918] hover:underline underline-offset-4"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8C7355]">
              Dubai Atelier
            </p>
            <address className="mt-4 not-italic text-sm leading-relaxed text-[#2E2C29]">
              <p>{STUDIO_INFO.addressLine1}</p>
              <p>{STUDIO_INFO.addressLine2}</p>
              <p className="mt-3 font-mono text-xs text-[#6A655D] tabular-nums">
                {STUDIO_INFO.coordinates}
              </p>
            </address>
            <div className="mt-4 space-y-1 text-sm text-[#2E2C29]">
              <p>{STUDIO_INFO.email}</p>
              <p className="tabular-nums">{STUDIO_INFO.phone}</p>
              <p className="pt-1 text-xs text-[#6A655D]">{STUDIO_INFO.hours}</p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#DDD6C8] pt-8 text-xs text-[#6A655D] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Mada Atelier Architecture & Interior Design LLC. Dubai, UAE.</p>
          <p>RIBA Chartered Practice · Dubai Municipality Licensed</p>
        </div>
      </div>
    </footer>
  );
}
