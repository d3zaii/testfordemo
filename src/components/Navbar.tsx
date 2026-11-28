import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PageRoute } from '../types';
import { STUDIO_INFO } from '../data/studioData';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleSelect = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#DDD6C8] bg-[#FAF8F4]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-8 px-6 lg:h-20 lg:px-10">
          {/* Zone 1: Single-element wordmark */}
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="font-serif text-xl font-medium tracking-[0.14em] text-[#1A1918] whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A1918]"
          >
            {STUDIO_INFO.name}
          </button>

          {/* Zone 2: Clean single-line text links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A1918] ${
                    isActive
                      ? 'text-[#1A1918]'
                      : 'text-[#6A655D] hover:text-[#1A1918]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#1A1918] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (desktop) + mobile menu toggle */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleSelect('contact')}
              className="hidden md:inline-flex items-center justify-center bg-[#1A1918] px-5 py-2.5 text-xs font-medium tracking-[0.1em] uppercase text-[#FAF8F4] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#33302C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1918]"
            >
              Inquire
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center text-[#1A1918] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1918]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 z-30 flex flex-col justify-between bg-[#FAF8F4] px-6 py-8 md:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#DDD6C8]">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className="flex min-h-[56px] items-center justify-between py-4 text-left transition-colors duration-150"
                  >
                    <span
                      className={`font-serif text-3xl ${
                        isActive ? 'text-[#1A1918] italic' : 'text-[#2E2C29]'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-[#8C7355] tabular-nums">
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-8 border-t border-[#DDD6C8] pt-6">
              <button
                type="button"
                onClick={() => handleSelect('contact')}
                className="w-full min-h-[48px] bg-[#1A1918] px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-[#FAF8F4] transition-colors duration-150 hover:bg-[#33302C]"
              >
                Start a Commission Enquiry
              </button>
              <div className="mt-6 space-y-1 text-xs text-[#6A655D]">
                <p>{STUDIO_INFO.addressLine1}</p>
                <p>{STUDIO_INFO.addressLine2}</p>
                <p className="pt-1 text-[#1A1918]">{STUDIO_INFO.email}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
