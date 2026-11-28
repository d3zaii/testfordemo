import React, { useMemo, useState } from 'react';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { Project, ProjectCategory } from '../types';
import { PROJECTS } from '../data/studioData';
import { ArchitecturalImage, Reveal } from '../components/Reveal';

interface ProjectsPageProps {
  onSelectProject: (project: Project) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Residential',
  'Interiors',
  'Cultural',
  'Hospitality',
];

export function ProjectsPage({ onSelectProject }: ProjectsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'index'>('grid');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const countsByCategory = useMemo(() => {
    const map: Record<ProjectCategory, number> = {
      All: PROJECTS.length,
      Residential: PROJECTS.filter((p) => p.category === 'Residential').length,
      Interiors: PROJECTS.filter((p) => p.category === 'Interiors').length,
      Cultural: PROJECTS.filter((p) => p.category === 'Cultural').length,
      Hospitality: PROJECTS.filter((p) => p.category === 'Hospitality').length,
    };
    return map;
  }, []);

  return (
    <section className="mx-auto max-w-[1380px] px-6 pt-12 pb-24 lg:px-10 lg:pt-20">
      <Reveal>
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C7355]">
          Portfolio Archive
        </p>
        <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="max-w-3xl font-serif text-[clamp(2.4rem,4.3vw,3.75rem)] font-normal leading-[1.08] tracking-tight text-[#1A1918] text-balance">
            Selected architecture and interior commissions across Dubai.
          </h1>
          <p className="max-w-sm text-sm leading-relaxed text-[#6A655D]">
            Select any commission to inspect its architectural narrative, floor area, and material
            specification dossier.
          </p>
        </div>
      </Reveal>

      {/* Interactive Filter & View Switch Bar */}
      <div className="mt-12 flex flex-col gap-4 border-t border-b border-[#DDD6C8] py-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter projects by typology"
          className="flex flex-wrap items-center gap-1"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex min-h-[38px] items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#1A1918] text-[#FAF8F4]'
                    : 'text-[#6A655D] hover:bg-[#EFECE6] hover:text-[#1A1918]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive ? 'text-[#D8D1C5]' : 'text-[#8C7355]'
                  }`}
                >
                  ({countsByCategory[category]})
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-pressed={viewMode === 'grid'}
            className={`inline-flex min-h-[38px] items-center gap-1.5 px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 border transition-colors duration-150 ${
              viewMode === 'grid'
                ? 'border-[#1A1918] bg-[#1A1918] text-[#FAF8F4]'
                : 'border-[#DDD6C8] text-[#6A655D] hover:text-[#1A1918]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Editorial Grid</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('index')}
            aria-pressed={viewMode === 'index'}
            className={`inline-flex min-h-[38px] items-center gap-1.5 px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 border transition-colors duration-150 ${
              viewMode === 'index'
                ? 'border-[#1A1918] bg-[#1A1918] text-[#FAF8F4]'
                : 'border-[#DDD6C8] text-[#6A655D] hover:text-[#1A1918]'
            }`}
          >
            <List className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Project Index</span>
          </button>
        </div>
      </div>

      {/* Editorial Grid View */}
      {viewMode === 'grid' ? (
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.05}>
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
                      <span className="font-mono tabular-nums">{project.year}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.areaSqm}</span>
                    </div>
                    <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-normal text-[#1A1918] transition-colors duration-150 group-hover:text-[#8C7355]">
                      {project.title}
                    </h2>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#6A655D]">
                      {project.summary}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#DDD6C8] text-[#1A1918] transition-colors duration-150 group-hover:bg-[#1A1918] group-hover:text-[#FAF8F4]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      ) : (
        /* Architectural Index Table View */
        <div className="mt-8 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#1A1918] text-xs font-medium tracking-[0.1em] uppercase text-[#8C7355]">
                <th className="py-4 pr-6 font-medium">Commission</th>
                <th className="py-4 px-4 font-medium">Typology</th>
                <th className="py-4 px-4 font-medium">Location</th>
                <th className="py-4 px-4 font-medium">Area</th>
                <th className="py-4 px-4 font-medium">Year</th>
                <th className="py-4 pl-4 text-right font-medium">Dossier</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDD6C8] text-sm">
              {filteredProjects.map((project) => (
                <tr
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                  className="group cursor-pointer transition-colors duration-150 hover:bg-[#F2EEE6]"
                >
                  <td className="py-5 pr-6 font-serif text-xl text-[#1A1918] group-hover:text-[#8C7355]">
                    {project.title}
                  </td>
                  <td className="py-5 px-4 text-[#6A655D]">{project.category}</td>
                  <td className="py-5 px-4 text-[#2E2C29]">{project.location}</td>
                  <td className="py-5 px-4 font-mono text-xs text-[#2E2C29] tabular-nums">
                    {project.areaSqm}
                  </td>
                  <td className="py-5 px-4 font-mono text-xs text-[#6A655D] tabular-nums">
                    {project.year}
                  </td>
                  <td className="py-5 pl-4 text-right">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProject(project);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-[#1A1918] underline underline-offset-4"
                    >
                      <span>Open</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
