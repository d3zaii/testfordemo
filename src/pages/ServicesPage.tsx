import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageRoute } from '../types';
import {
  MATERIAL_STUDIES,
  SCOPE_PROFILES,
  SERVICE_DISCIPLINES,
} from '../data/studioData';
import { ElevationMotifSvg, Reveal } from '../components/Reveal';

interface ServicesPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [activeScopeId, setActiveScopeId] = useState<'villa' | 'penthouse' | 'hospitality'>('villa');

  const activeScope =
    SCOPE_PROFILES.find((item) => item.id === activeScopeId) || SCOPE_PROFILES[0];

  return (
    <div>
      {/* Header */}
      <section className="mx-auto max-w-[1380px] px-6 pt-12 pb-16 lg:px-10 lg:pt-20 lg:pb-20">
        <Reveal>
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C7355]">
            Architectural & Interior Services
          </p>
          <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="lg:col-span-8 font-serif text-[clamp(2.4rem,4.3vw,3.75rem)] font-normal leading-[1.08] tracking-tight text-[#1A1918] text-balance">
              Singular accountability from concept sketches to site handover.
            </h1>
            <p className="lg:col-span-4 text-sm leading-relaxed text-[#6A655D]">
              We offer an integrated architectural and interior service across Dubai, Abu Dhabi,
              and select international residences.
            </p>
          </div>
        </Reveal>

        {/* Four Core Disciplines */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          {SERVICE_DISCIPLINES.map((discipline, idx) => (
            <Reveal
              key={discipline.number}
              delay={idx * 0.06}
              className="border border-[#DDD6C8] bg-[#F2EEE6]/50 p-8 lg:p-10"
            >
              <div className="flex items-center justify-between border-b border-[#DDD6C8] pb-4">
                <span className="font-mono text-xs text-[#8C7355] tabular-nums">
                  {discipline.number}
                </span>
                <span className="text-xs text-[#6A655D]">Core Practice</span>
              </div>
              <h2 className="mt-6 font-serif text-2xl sm:text-3xl font-normal text-[#1A1918]">
                {discipline.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#2E2C29]">{discipline.fullDesc}</p>

              <div className="mt-6 border-t border-[#DDD6C8] pt-5">
                <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#8C7355]">
                  Key Deliverables
                </p>
                <ul className="mt-3 space-y-2">
                  {discipline.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-[#6A655D]">
                      <span aria-hidden="true" className="text-[#8C7355]">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Interactive Commission Scope & Timeline Explorer */}
      <section className="border-t border-[#DDD6C8] bg-[#F2EEE6]/70">
        <div className="mx-auto max-w-[1380px] px-6 py-20 lg:px-10 lg:py-24">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C7355]">
                  Scope Calibration
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-normal text-[#1A1918]">
                  Typical timelines and scope by project typology.
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Select project typology"
                className="flex flex-wrap items-center gap-1 border border-[#DDD6C8] bg-[#FAF8F4] p-1"
              >
                {SCOPE_PROFILES.map((profile) => {
                  const isActive = profile.id === activeScopeId;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveScopeId(profile.id)}
                      className={`min-h-[38px] px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                        isActive
                          ? 'bg-[#1A1918] text-[#FAF8F4]'
                          : 'text-[#6A655D] hover:text-[#1A1918]'
                      }`}
                    >
                      {profile.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-10 border border-[#DDD6C8] bg-[#FAF8F4] p-8 lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8C7355]">
                Selected Typology
              </p>
              <h3 className="mt-3 font-serif text-3xl font-normal text-[#1A1918]">
                {activeScope.label}
              </h3>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#2E2C29]">
                {activeScope.summary}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#DDD6C8] pt-6 sm:grid-cols-2">
                {activeScope.keyDeliverables.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-[#2E2C29]">
                    <span aria-hidden="true" className="text-[#8C7355]">
                      —
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between border-t border-[#DDD6C8] pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <dl className="divide-y divide-[#DDD6C8] text-sm">
                <div className="flex justify-between gap-4 py-3.5">
                  <dt className="text-[#6A655D]">Typical Floor Area</dt>
                  <dd className="font-mono text-xs font-medium text-[#1A1918] tabular-nums">
                    {activeScope.typicalArea}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3.5">
                  <dt className="text-[#6A655D]">Expected Duration</dt>
                  <dd className="font-mono text-xs font-medium text-[#1A1918] tabular-nums">
                    {activeScope.duration}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3.5">
                  <dt className="text-[#6A655D]">Framework</dt>
                  <dd className="text-right font-medium text-[#1A1918]">{activeScope.stages}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="mt-8 inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#1A1918] px-6 py-3 text-xs font-medium tracking-[0.12em] uppercase text-[#FAF8F4] transition-colors duration-150 hover:bg-[#33302C]"
              >
                <span>Request Proposal for This Scope</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Material Provenance & Elevation Study */}
      <section className="border-t border-[#DDD6C8] bg-[#FAF8F4]">
        <div className="mx-auto max-w-[1380px] px-6 py-20 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C7355]">
                Material Provenance
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal text-[#1A1918]">
                Direct quarry sourcing & architectural detailing.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#6A655D]">
                We specify raw, unlacquered materials that withstand Gulf coastal humidity and
                direct sun without synthetic coatings.
              </p>
              <div className="mt-8">
                <ElevationMotifSvg />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="divide-y divide-[#DDD6C8] border-t border-b border-[#DDD6C8]">
                {MATERIAL_STUDIES.map((mat) => (
                  <div
                    key={mat.name}
                    className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <span
                        aria-hidden="true"
                        className={`h-11 w-11 shrink-0 border border-[#DDD6C8] ${mat.swatchTone}`}
                      />
                      <div>
                        <p className="font-serif text-xl text-[#1A1918]">{mat.name}</p>
                        <p className="text-xs text-[#6A655D]">
                          {mat.origin} · {mat.finish}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-[#6A655D] sm:text-right">{mat.application}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex min-h-[44px] items-center gap-2 border-b border-[#1A1918] pb-1 text-xs font-medium tracking-[0.12em] uppercase text-[#1A1918] transition-opacity duration-150 hover:opacity-70"
                >
                  <span>See Materials in Built Works</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
