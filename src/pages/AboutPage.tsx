import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageRoute } from '../types';
import {
  PROCESS_STAGES,
  STUDIO_IMAGE,
  STUDIO_INFO,
  STUDIO_METRICS,
  TEAM_PRINCIPALS,
} from '../data/studioData';
import { ArchitecturalImage, Reveal } from '../components/Reveal';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="mx-auto max-w-[1380px] px-6 pt-12 pb-16 lg:px-10 lg:pt-20 lg:pb-20">
        <Reveal>
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C7355]">
            About the Practice
          </p>
          <h1 className="mt-4 max-w-4xl font-serif text-[clamp(2.4rem,4.5vw,4rem)] font-normal leading-[1.06] tracking-tight text-[#1A1918] text-balance">
            An architectural practice rooted in the climate, geology, and craft of the Emirates.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#6A655D]">
            Founded in Dubai in 2008, Mada Atelier brings together architects, interior designers,
            and material researchers committed to buildings of quiet longevity rather than passing
            spectacle.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <ArchitecturalImage
              src={STUDIO_IMAGE.url}
              alt={STUDIO_IMAGE.alt}
              title="Mada Atelier Studio, Building 7 d3"
              priority
              className="aspect-[4/5] w-full border border-[#DDD6C8]"
            />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:pt-4">
            <h2 className="font-serif text-3xl font-normal text-[#1A1918]">
              Architecture of shadow, mass, and stillness.
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-[#2E2C29]">
              <p>
                Traditional Gulf architecture understood a fundamental truth: in an intense desert
                climate, luxury is measured by thermal calm, filtered daylight, and sheltered
                courtyard air.
              </p>
              <p>
                Our work translates those enduring spatial lessons into contemporary architectural
                language—using deep cantilevered travertine soffits, inward-looking colonnades, and
                hand-dressed limestone walls that absorb heat slowly and soften glare.
              </p>
              <p>
                Operating from Building 7 in Dubai Design District, our studio limits annual
                commissions so our three founding partners remain personally engaged from first
                site walk through white-glove completion.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 border-t border-b border-[#DDD6C8]">
              {STUDIO_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`py-5 ${idx % 2 === 1 ? 'border-l border-[#DDD6C8] pl-6' : 'pr-6'} ${
                    idx >= 2 ? 'border-t border-[#DDD6C8]' : ''
                  }`}
                >
                  <p className="font-serif text-2xl text-[#1A1918] tabular-nums">{metric.value}</p>
                  <p className="mt-1 text-xs text-[#6A655D]">{metric.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Principals & Leadership (3-column grid) */}
      <section className="border-t border-[#DDD6C8] bg-[#F2EEE6]/60">
        <div className="mx-auto max-w-[1380px] px-6 py-20 lg:px-10 lg:py-24">
          <Reveal>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C7355]">
              Leadership
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-normal text-[#1A1918]">
              Studio Principals
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {TEAM_PRINCIPALS.map((principal, idx) => (
              <Reveal
                key={principal.name}
                delay={idx * 0.08}
                className="border border-[#DDD6C8] bg-[#FAF8F4] p-7"
              >
                <div className="flex items-center justify-between border-b border-[#DDD6C8] pb-5">
                  <div
                    aria-hidden="true"
                    className="flex h-12 w-12 items-center justify-center border border-[#DDD6C8] bg-[#F2EEE6] font-serif text-lg text-[#1A1918]"
                  >
                    {principal.initials}
                  </div>
                  <span className="font-mono text-xs text-[#8C7355] tabular-nums">
                    {principal.tenure}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-2xl font-normal text-[#1A1918]">
                  {principal.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#8C7355]">{principal.role}</p>
                <p className="mt-3 text-xs text-[#6A655D]">{principal.credentials}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#2E2C29]">{principal.bio}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="border-t border-[#DDD6C8] bg-[#FAF8F4]">
        <div className="mx-auto max-w-[1380px] px-6 py-20 lg:px-10 lg:py-24">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C7355]">
                  Architectural Methodology
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-normal text-[#1A1918]">
                  Four disciplined stages from plot to handover.
                </h2>
              </div>
              <p className="text-xs text-[#6A655D]">
                {STUDIO_INFO.addressLine1} · {STUDIO_INFO.addressLine2}
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STAGES.map((stage, idx) => (
              <Reveal
                key={stage.step}
                delay={idx * 0.06}
                className="border-t border-[#1A1918] pt-6"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[#8C7355]">{stage.step}</span>
                  <span className="font-mono text-[#6A655D] tabular-nums">{stage.timing}</span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-normal text-[#1A1918]">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6A655D]">{stage.detail}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-6 border-t border-[#DDD6C8] pt-8">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#1A1918] px-6 py-3 text-xs font-medium tracking-[0.12em] uppercase text-[#FAF8F4] transition-colors duration-150 hover:bg-[#33302C]"
            >
              <span>View Built Projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[44px] items-center gap-2 border-b border-[#1A1918] pb-1 text-xs font-medium tracking-[0.12em] uppercase text-[#1A1918] transition-opacity duration-150 hover:opacity-70"
            >
              <span>Arrange a Studio Visit in d3</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
