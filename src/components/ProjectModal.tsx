import React, { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Project } from '../types';
import { ArchitecturalImage } from './Reveal';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onInquire: (projectTitle: string) => void;
}

export function ProjectModal({ project, onClose, onInquire }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1918]/75 p-4 sm:p-6 lg:p-10 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="monograph-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto bg-[#FAF8F4] text-[#1A1918] border border-[#DDD6C8]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#DDD6C8] bg-[#FAF8F4]/95 px-6 py-4 backdrop-blur-sm lg:px-10">
              <div className="flex items-center gap-2 text-xs text-[#6A655D]">
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.location}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.year}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project monograph"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#DDD6C8] text-[#1A1918] transition-colors duration-150 hover:bg-[#EFEAE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1918]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 lg:p-10">
              <ArchitecturalImage
                src={project.imageUrl}
                alt={project.imageAlt}
                title={project.title}
                className="aspect-[16/9] w-full"
              />

              <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h2
                    id="monograph-title"
                    className="font-serif text-3xl font-normal tracking-tight text-[#1A1918] sm:text-4xl text-balance"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-[#2E2C29]">
                    {project.narrative}
                  </p>

                  {project.clientQuote && (
                    <blockquote className="mt-8 border-t border-b border-[#DDD6C8] py-6">
                      <p className="font-serif text-xl italic leading-relaxed text-[#1A1918]">
                        “{project.clientQuote.quote}”
                      </p>
                      <footer className="mt-3 text-xs tracking-wide text-[#6A655D]">
                        — {project.clientQuote.attribution}
                      </footer>
                    </blockquote>
                  )}
                </div>

                <div className="lg:col-span-5">
                  <div className="border border-[#DDD6C8] bg-[#F2EEE6] p-6">
                    <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8C7355]">
                      Commission Dossier
                    </p>
                    <dl className="mt-5 divide-y divide-[#DDD6C8] text-sm">
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-[#6A655D]">Location</dt>
                        <dd className="text-right font-medium text-[#1A1918]">{project.location}</dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-[#6A655D]">Built Area</dt>
                        <dd className="text-right font-mono text-xs font-medium text-[#1A1918] tabular-nums">
                          {project.areaSqm}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-[#6A655D]">Completion</dt>
                        <dd className="text-right font-mono text-xs font-medium text-[#1A1918] tabular-nums">
                          {project.year}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-[#6A655D]">Scope</dt>
                        <dd className="text-right font-medium text-[#1A1918]">{project.scope}</dd>
                      </div>
                    </dl>

                    <div className="mt-6 border-t border-[#DDD6C8] pt-5">
                      <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8C7355]">
                        Material Palette
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#2E2C29]">
                        {project.materials.join(' · ')}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onInquire(project.title)}
                      className="mt-6 inline-flex w-full min-h-[44px] items-center justify-center gap-2 bg-[#1A1918] px-5 py-3 text-xs font-medium tracking-[0.12em] uppercase text-[#FAF8F4] transition-colors duration-150 hover:bg-[#33302C]"
                    >
                      <span>Request Similar Commission</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
