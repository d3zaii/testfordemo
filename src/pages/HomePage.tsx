import React, { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Plus, Minus } from 'lucide-react';
import { PageRoute, Project, ProjectCategory } from '../types';
import {
  HERO_IMAGE,
  MATERIAL_STUDIES,
  PROJECTS,
  SERVICE_DISCIPLINES,
  STUDIO_IMAGE,
  STUDIO_METRICS,
} from '../data/studioData';
import { ArchitecturalImage, ElevationMotifSvg, Reveal } from '../components/Reveal';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectProject: (project: Project) => void;
}

const HOME_CATEGORIES: ProjectCategory[] = [
  'All',
  'Residential',
  'Interiors',
  'Cultural',
  'Hospitality',
];

export function HomePage({ onNavigate, onSelectProject }: HomePageProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [expandedDiscipline, setExpandedDiscipline] = useState<string>('01.');

  const displayedProjects = useMemo(() => {
    const filtered =
      activeCategory === 'All'
        ? PROJECTS.filter((p) => p.featured)
        : PROJECTS.filter((p) => p.category === activeCategory);
    return filtered.slice(0, 4);
  }, [activeCategory]);

  return (
    <div>
      {/* 1. Hero Split Section */}
      <section className="mx-auto max-w-[1380px] px-6 pt-10 pb-12 lg:px-10 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5 lg:py-4">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C7355]">
                Dubai Design District · Est. 2008
              </p>
              <h1 className="mt-5 font-serif text-[clamp(2.5rem,4.3vw,4rem)] font-normal leading-[1.06] tracking-tight text-[#1A1918] text-balance">
                Architecture calibrated to desert light and quiet permanence.
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#6A655D]">
                Mada Atelier is an independent Dubai practice shaping private waterfront
                residences, sky penthouses, and cultural interiors from honed stone, timber, and
                measured shadow.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#1A1918] px-6 py-3 text-xs font-medium tracking-[0.12em] uppercase text-[#FAF8F4] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#33302C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1918]"
              >
                <span>Explore Selected Works</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#1A1918]/40 pb-0.5 text-xs font-medium tracking-[0.12em] uppercase text-[#1A1918] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#1A1918]"
              >
                <span>Private Consultation</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <div
              onClick={() => onSelectProject(PROJECTS[0])}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(PROJECTS[0]);
                }
              }}
              aria-label="Inspect Frond M Waterfront Villa monograph"
              className="group relative flex-1 cursor-pointer overflow-hidden border border-[#DDD6C8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A1918]"
            >
              <ArchitecturalImage
                src={HERO_IMAGE.url}
                alt={HERO_IMAGE.alt}
                title="Frond M Waterfront Villa"
                priority
                className="aspect-[16/10] w-full lg:aspect-auto lg:h-full lg:min-h-[480px]"
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A1918]/75 via-[#1A1918]/25 to-transparent p-6 text-[#FAF8F4]">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs tracking-[0.12em] uppercase text-[#EFECE6]/85">
                      Featured Commission · Palm Jumeirah
                    </p>
                    <p className="mt-1 font-serif text-xl sm:text-2xl font-normal">
                      Frond M Waterfront Villa
                    </p>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 text-xs tracking-wide text-[#FAF8F4]/90">
                    View Monograph <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-Column Studio Proof Strip */}
        <div className="mt-12 grid grid-cols-2 border-t border-b border-[#DDD6C8] lg:grid-cols-4">
          {STUDIO_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-6 ${idx % 2 === 1 ? 'pl-6 lg:pl-8' : 'pr-6'} ${
                idx > 0 ? 'lg:border-l lg:border-[#DDD6C8] lg:px-8' : 'lg:pr-8'
              } ${idx >= 2 ? 'border-t border-[#DDD6C8] lg:border-t-0' : ''}`}
            >
              <p className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1918] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6A655D]">{metric.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Studio Ethos & Material Honesty */}
      <section className="border-t border-[#DDD6C8] bg-[#F2EEE6]/60">
        <div className="mx-auto max-w-[1380px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <ArchitecturalImage
                src={STUDIO_IMAGE.url}
                alt={STUDIO_IMAGE.alt}
                title="Dubai Design District Atelier"
                className="aspect-[3/4] w-full border border-[#DDD6C8]"
              />
              <div className="mt-3 flex items-center justify-between text-xs text-[#6A655D]">
                <span>Building 7 Material Library, d3</span>
                <span className="font-mono tabular-nums">25.1869° N</span>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C7355]">
                Studio Philosophy
              </p>
              <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.12] tracking-tight text-[#1A1918] text-balance">
                Restraint, thermal clarity, and tactile natural materials.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#2E2C29]">
                In a city defined by velocity and spectacle, our studio pursues quiet architecture.
                We design spaces that respond directly to Gulf sunlight—using deep structural
                overhangs, sheltered courtyard microclimates, and thick mineral masonry that ages
                with grace.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#6A655D]">
                Every commission begins in our Dubai Design District material archive, pairing
                architectural geometry with full-scale travertine slabs, lime plasters, and
                hand-finished European oak.
              </p>

              {/* Material Studies Trio */}
              <div className="mt-10 border-t border-[#DDD6C8]">
                {MATERIAL_STUDIES.map((material) => (
                  <div
                    key={material.name}
                    className="flex flex-col gap-3 border-b border-[#DDD6C8] py-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <span
                        aria-hidden="true"
                        className={`h-9 w-9 shrink-0 border border-[#DDD6C8] ${material.swatchTone}`}
                      />
                      <div>
                        <p className="text-sm font-medium text-[#1A1918]">{material.name}</p>
                        <p className="text-xs text-[#6A655D]">
                          {material.origin} · {material.finish}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-[#6A655D] sm:text-right sm:max-w-[240px]">
                      {material.application}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex min-h-[44px] items-center gap-2 border-b border-[#1A1918] pb-1 text-xs font-medium tracking-[0.12em] uppercase text-[#1A1918] transition-opacity duration-150 hover:opacity-70"
                >
                  <span>Read About Our Practice</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Selected Works Showcase with Interactive Filter */}
      <section className="border-t border-[#DDD6C8] bg-[#FAF8F4]">
        <div className="mx-auto max-w-[1380px] px-6 py-20 lg:px-10 lg:py-28">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C7355]">
                  Selected Commissions
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-tight text-[#1A1918] text-balance">
                  Built across Dubai’s waterfronts and cultural quarters.
                </h2>
              </div>

              {/* Clean Interactive Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter featured projects by category"
                className="flex flex-wrap items-center gap-1 border border-[#DDD6C8] bg-[#F2EEE6] p-1"
              >
                {HOME_CATEGORIES.map((category) => {
                  const active = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(category)}
                      className={`min-h-[36px] px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                        active
                          ? 'bg-[#1A1918] text-[#FAF8F4]'
                          : 'text-[#6A655D] hover:text-[#1A1918]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
            {displayedProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.06}>
                <article
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className="group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A1918]"
                >
                  <div className="overflow-hidden border border-[#DDD6C8]">
                    <ArchitecturalImage
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      title={project.title}
                      className="aspect-[4/3] w-full"
                      imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6A655D]">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.areaSqm}</span>
                      </div>
                      <h3 className="mt-2 font-serif text-2xl font-normal text-[#1A1918] transition-colors duration-150 group-hover:text-[#8C7355]">
                        {project.title}
                      </h3>
                      <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#6A655D]">
                        {project.summary}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#DDD6C8] text-[#1A1918] transition-colors duration-150 group-hover:bg-[#1A1918] group-hover:text-[#FAF8F4]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 flex justify-start border-t border-[#DDD6C8] pt-8">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex min-h-[46px] items-center gap-2.5 border border-[#1A1918] px-6 py-3 text-xs font-medium tracking-[0.12em] uppercase text-[#1A1918] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1A1918] hover:text-[#FAF8F4]"
            >
              <span>View Complete Portfolio Archive</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Core Architectural Disciplines */}
      <section className="border-t border-[#DDD6C8] bg-[#F2EEE6]/60">
        <div className="mx-auto max-w-[1380px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C7355]">
                  Practice Disciplines
                </p>
                <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-normal leading-[1.12] tracking-tight text-[#1A1918] text-balance">
                  Integrated from masterplan to bespoke bronze hardware.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#6A655D]">
                  Our studio unites registered architects, interior architects, and site engineers
                  under one roof—ensuring spatial proportions and craft details remain intact from
                  first sketch to final handover.
                </p>
              </div>

              <div className="mt-10 hidden lg:block">
                <ElevationMotifSvg />
                <p className="mt-3 font-mono text-[11px] tracking-wide text-[#6A655D]">
                  TYPICAL SECTIONAL STUDY · PASSIVE SHADING OVERHANG 1:100
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="border-t border-[#DDD6C8]">
                {SERVICE_DISCIPLINES.map((discipline) => {
                  const isOpen = expandedDiscipline === discipline.number;
                  return (
                    <div key={discipline.number} className="border-b border-[#DDD6C8]">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedDiscipline(isOpen ? '' : discipline.number)
                        }
                        aria-expanded={isOpen}
                        className="flex w-full items-start justify-between gap-6 py-6 text-left transition-colors duration-150 hover:text-[#8C7355] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1918]"
                      >
                        <div className="flex items-baseline gap-5">
                          <span className="font-mono text-xs text-[#8C7355] tabular-nums shrink-0">
                            {discipline.number}
                          </span>
                          <div>
                            <h3 className="font-serif text-2xl font-normal text-[#1A1918]">
                              {discipline.title}
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#6A655D]">
                              {discipline.shortDesc}
                            </p>
                          </div>
                        </div>

                        <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center border border-[#DDD6C8] text-[#1A1918]">
                          {isOpen ? (
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="pb-6 pl-10 pr-4">
                          <p className="text-sm leading-relaxed text-[#2E2C29]">
                            {discipline.fullDesc}
                          </p>
                          <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {discipline.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-center gap-2 text-xs text-[#6A655D]"
                              >
                                <span aria-hidden="true" className="text-[#8C7355]">
                                  —
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex min-h-[44px] items-center gap-2 border-b border-[#1A1918] pb-1 text-xs font-medium tracking-[0.12em] uppercase text-[#1A1918] transition-opacity duration-150 hover:opacity-70"
                >
                  <span>Explore Services & Project Timelines</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Private Commission Call-to-Action Band */}
      <section className="bg-[#1A1918] text-[#FAF8F4]">
        <div className="mx-auto max-w-[1380px] px-6 py-20 lg:px-10 lg:py-24">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C9BCAA]">
                  New Commissions 2026 / 2027
                </p>
                <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.1] text-[#FAF8F4] text-balance">
                  Considering a private residence, penthouse, or hospitality project in Dubai?
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D8D1C5]">
                  We accept a limited number of commissions each year to guarantee direct principal
                  involvement across every drawing and site visit.
                </p>
              </div>

              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex min-h-[48px] items-center gap-3 bg-[#FAF8F4] px-7 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-[#1A1918] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E6E0D4]"
                >
                  <span>Discuss Your Commission</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
