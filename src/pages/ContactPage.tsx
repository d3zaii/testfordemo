import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { Reveal } from '../components/Reveal';

interface ContactPageProps {
  preselectedReference?: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  typology: string;
  location: string;
  budget: string;
  brief: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  brief?: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  phone: '',
  typology: 'Private Villa (Ground-Up)',
  location: 'Palm Jumeirah',
  budget: 'AED 8M – AED 20M',
  brief: '',
};

export function ContactPage({ preselectedReference }: ContactPageProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedReference) {
      setForm((prev) => ({
        ...prev,
        brief:
          prev.brief ||
          `Enquiring regarding a commission inspired by ${preselectedReference}.`,
      }));
    }
  }, [preselectedReference]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.brief.trim() || form.brief.trim().length < 15) {
      nextErrors.brief =
        'Please share a brief overview of your site, timeline, or design goals (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    const refNumber = `MDA-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refNumber);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedRef(null);
  };

  return (
    <section className="mx-auto max-w-[1380px] px-6 pt-12 pb-24 lg:px-10 lg:pt-20">
      <Reveal>
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C7355]">
          Commission Enquiries
        </p>
        <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.4rem,4.3vw,3.75rem)] font-normal leading-[1.08] tracking-tight text-[#1A1918] text-balance">
          Begin a conversation with our Dubai studio.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#6A655D]">
          Share the outline of your site, residence, or hospitality project. A studio partner will
          respond within two business days to arrange an introductory meeting in d3 or online.
        </p>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Enquiry Form */}
        <div className="lg:col-span-7">
          {submittedRef ? (
            <div className="border border-[#DDD6C8] bg-[#F2EEE6] p-8 sm:p-10">
              <div className="flex items-center gap-3 text-[#1A1918]">
                <CheckCircle2 className="h-5 w-5 text-[#4A6B4E]" aria-hidden="true" />
                <span className="text-xs font-medium tracking-[0.12em] uppercase text-[#4A6B4E]">
                  Enquiry Received
                </span>
              </div>

              <h2 className="mt-4 font-serif text-3xl font-normal text-[#1A1918]">
                Thank you, {form.fullName}.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#2E2C29]">
                Your architectural brief has been logged with our Dubai Design District studio. Our
                partners will review your requirements and reach out to{' '}
                <span className="font-medium text-[#1A1918]">{form.email}</span> shortly.
              </p>

              <dl className="mt-8 divide-y divide-[#DDD6C8] border-t border-b border-[#DDD6C8] text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#6A655D]">Reference</dt>
                  <dd className="font-mono text-xs font-medium text-[#1A1918] tabular-nums">
                    {submittedRef}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#6A655D]">Typology</dt>
                  <dd className="text-right text-[#1A1918]">{form.typology}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#6A655D]">Location</dt>
                  <dd className="text-right text-[#1A1918]">{form.location}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#6A655D]">Estimated Investment</dt>
                  <dd className="text-right font-mono text-xs text-[#1A1918] tabular-nums">
                    {form.budget}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleReset}
                className="mt-8 inline-flex min-h-[44px] items-center gap-2 border border-[#1A1918] px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#1A1918] transition-colors duration-150 hover:bg-[#1A1918] hover:text-[#FAF8F4]"
              >
                <span>Submit Another Enquiry</span>
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6 border border-[#DDD6C8] bg-[#FAF8F4] p-6 sm:p-10"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-medium tracking-[0.1em] uppercase text-[#6A655D]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder="e.g. Tariq Al-Mansoori"
                    className={`mt-2 w-full border bg-[#FAF8F4] px-4 py-3 text-sm text-[#1A1918] placeholder:text-[#6A655D]/60 focus:outline-none ${
                      errors.fullName
                        ? 'border-[#9B3B3B]'
                        : 'border-[#DDD6C8] focus:border-[#1A1918]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B3B3B]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium tracking-[0.1em] uppercase text-[#6A655D]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="name@domain.ae"
                    className={`mt-2 w-full border bg-[#FAF8F4] px-4 py-3 text-sm text-[#1A1918] placeholder:text-[#6A655D]/60 focus:outline-none ${
                      errors.email
                        ? 'border-[#9B3B3B]'
                        : 'border-[#DDD6C8] focus:border-[#1A1918]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B3B3B]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-medium tracking-[0.1em] uppercase text-[#6A655D]"
                  >
                    Telephone (Optional)
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+971 50 000 0000"
                    className="mt-2 w-full border border-[#DDD6C8] bg-[#FAF8F4] px-4 py-3 text-sm text-[#1A1918] placeholder:text-[#6A655D]/60 focus:border-[#1A1918] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="typology"
                    className="block text-xs font-medium tracking-[0.1em] uppercase text-[#6A655D]"
                  >
                    Project Typology
                  </label>
                  <select
                    id="typology"
                    value={form.typology}
                    onChange={(e) => setForm({ ...form, typology: e.target.value })}
                    className="mt-2 w-full border border-[#DDD6C8] bg-[#FAF8F4] px-4 py-3 text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
                  >
                    <option>Private Villa (Ground-Up)</option>
                    <option>Sky Penthouse / Apartment Interior</option>
                    <option>Villa Renovation & Architecture</option>
                    <option>Hospitality / Boutique Hotel</option>
                    <option>Cultural / Gallery Space</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="location"
                    className="block text-xs font-medium tracking-[0.1em] uppercase text-[#6A655D]"
                  >
                    District / Emirate
                  </label>
                  <select
                    id="location"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="mt-2 w-full border border-[#DDD6C8] bg-[#FAF8F4] px-4 py-3 text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
                  >
                    <option>Palm Jumeirah</option>
                    <option>Jumeirah / Al Wasl</option>
                    <option>DIFC / Downtown Dubai</option>
                    <option>Emirates Hills / Dubai Hills</option>
                    <option>Alserkal / Dubai Creek Harbour</option>
                    <option>Abu Dhabi / Saadiyat Island</option>
                    <option>Other UAE / International</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="budget"
                    className="block text-xs font-medium tracking-[0.1em] uppercase text-[#6A655D]"
                  >
                    Estimated Construction Budget
                  </label>
                  <select
                    id="budget"
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className="mt-2 w-full border border-[#DDD6C8] bg-[#FAF8F4] px-4 py-3 text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
                  >
                    <option>AED 3M – AED 8M</option>
                    <option>AED 8M – AED 20M</option>
                    <option>AED 20M – AED 45M</option>
                    <option>AED 45M+</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="brief"
                  className="block text-xs font-medium tracking-[0.1em] uppercase text-[#6A655D]"
                >
                  Project Brief & Timeline *
                </label>
                <textarea
                  id="brief"
                  rows={5}
                  required
                  value={form.brief}
                  onChange={(e) => {
                    setForm({ ...form, brief: e.target.value });
                    if (errors.brief) setErrors({ ...errors, brief: undefined });
                  }}
                  placeholder="Describe your plot or residence, approximate built-up area, and intended start date..."
                  className={`mt-2 w-full border bg-[#FAF8F4] px-4 py-3 text-sm text-[#1A1918] placeholder:text-[#6A655D]/60 focus:outline-none ${
                    errors.brief
                      ? 'border-[#9B3B3B]'
                      : 'border-[#DDD6C8] focus:border-[#1A1918]'
                  }`}
                />
                {errors.brief && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B3B3B]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.brief}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 bg-[#1A1918] px-8 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-[#FAF8F4] transition-colors duration-150 hover:bg-[#33302C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1918]"
              >
                <span>Submit Commission Enquiry</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>

        {/* Right: Dubai Atelier Details & Architectural District Vector Plan */}
        <div className="lg:col-span-5">
          <div className="border border-[#DDD6C8] bg-[#F2EEE6] p-8">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C7355]">
              Studio Address
            </p>
            <h2 className="mt-3 font-serif text-2xl font-normal text-[#1A1918]">
              Dubai Design District (d3)
            </h2>
            <address className="mt-4 not-italic text-sm leading-relaxed text-[#2E2C29]">
              <p>{STUDIO_INFO.addressLine1}</p>
              <p>{STUDIO_INFO.addressLine2}</p>
            </address>

            <dl className="mt-8 divide-y divide-[#DDD6C8] border-t border-b border-[#DDD6C8] text-sm">
              <div className="flex justify-between gap-4 py-3.5">
                <dt className="text-[#6A655D]">Direct Email</dt>
                <dd className="font-medium text-[#1A1918]">{STUDIO_INFO.email}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3.5">
                <dt className="text-[#6A655D]">Telephone</dt>
                <dd className="font-mono text-xs font-medium text-[#1A1918] tabular-nums">
                  {STUDIO_INFO.phone}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3.5">
                <dt className="text-[#6A655D]">Studio Hours</dt>
                <dd className="text-right text-xs text-[#2E2C29]">{STUDIO_INFO.hours}</dd>
              </div>
            </dl>

            {/* Minimal Architectural Site Plan Diagram for d3 */}
            <div className="mt-8 border border-[#DDD6C8] bg-[#FAF8F4] p-5">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#6A655D]">
                <span>DISTRICT SITE PLAN · d3</span>
                <span className="tabular-nums">{STUDIO_INFO.coordinates}</span>
              </div>
              <svg
                viewBox="0 0 320 170"
                fill="none"
                aria-label="Minimalist architectural site plan showing Building 7 in Dubai Design District near Dubai Creek"
                className="mt-4 w-full text-[#1A1918]"
              >
                {/* Creek Waterway */}
                <path
                  d="M0 142 C85 130, 195 148, 320 128"
                  stroke="#8C7355"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <text x="12" y="158" fill="#6A655D" fontSize="8" fontFamily="monospace">
                  DUBAI WATER CANAL
                </text>

                {/* District Grid */}
                <line x1="20" y1="54" x2="300" y2="54" stroke="#DDD6C8" strokeWidth="1" />
                <line x1="20" y1="104" x2="300" y2="104" stroke="#DDD6C8" strokeWidth="1" />
                <line x1="95" y1="22" x2="95" y2="122" stroke="#DDD6C8" strokeWidth="1" />
                <line x1="215" y1="22" x2="215" y2="122" stroke="#DDD6C8" strokeWidth="1" />

                {/* Buildings */}
                <rect x="44" y="64" width="38" height="28" stroke="#6A655D" strokeWidth="0.75" />
                <rect x="112" y="64" width="44" height="28" stroke="#6A655D" strokeWidth="0.75" />
                <rect
                  x="166"
                  y="64"
                  width="40"
                  height="28"
                  fill="#1A1918"
                  stroke="#1A1918"
                  strokeWidth="1"
                />
                <text x="176" y="81" fill="#FAF8F4" fontSize="8" fontFamily="monospace">
                  BLDG 7
                </text>
                <rect x="230" y="64" width="48" height="28" stroke="#6A655D" strokeWidth="0.75" />

                <text x="20" y="38" fill="#6A655D" fontSize="8" fontFamily="monospace">
                  RAS AL KHOR RD · AL KHAIL ACCESS
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
