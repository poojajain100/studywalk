import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  BrainCircuit,
  CalendarClock,
  CheckCircle2,
  Database,
  ShieldCheck,
} from 'lucide-react';
import { PROGRAMS, type ProgramId } from '../data/studywalk';

interface ProgramsProps {
  onSelectProgram: (programId: ProgramId) => void;
  onBookDemoClick: () => void;
}

function renderProgramBanner(id: ProgramId) {
  if (id === 'statistics-grad-pg') {
    return (
      <div className="flex h-11 w-full items-center justify-center rounded-full bg-[#E6EEFF] text-brand-blue transition-colors duration-200 group-hover:bg-[#DCE7FF]">
        <BarChart3
          className="h-5 w-5 transition-transform duration-250 ease-out group-hover:scale-125"
          strokeWidth={2}
          aria-hidden="true"
        />
      </div>
    );
  }
  if (id === 'data-science') {
    return (
      <div className="flex h-11 w-full items-center justify-center rounded-full bg-brand-pink-tint text-brand-pink transition-colors duration-200 group-hover:bg-[#FAD6E5]">
        <Database
          className="h-5 w-5 transition-transform duration-250 ease-out group-hover:scale-125"
          strokeWidth={2}
          aria-hidden="true"
        />
      </div>
    );
  }
  return (
    <div className="flex h-11 w-full items-center justify-center rounded-full bg-[#E6EEFF] text-brand-blue transition-colors duration-200 group-hover:bg-[#DCE7FF]">
      <BrainCircuit
        className="h-5 w-5 transition-transform duration-250 ease-out group-hover:scale-125"
        strokeWidth={2}
        aria-hidden="true"
      />
    </div>
  );
}

export function Programs({ onSelectProgram, onBookDemoClick }: ProgramsProps) {
  const [activeRoadmapId, setActiveRoadmapId] =
    useState<ProgramId>('statistics-grad-pg');

  const activeProgram =
    PROGRAMS.find((item) => item.id === activeRoadmapId) ?? PROGRAMS[0];

  return (
    <section
      id="programs"
      className="border-b border-brand-navy/8 bg-brand-pale py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-display text-[clamp(1.95rem,3.3vw,2.65rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-brand-navy">
            Global 1:1 online courses
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-slate-600">
            Three focused tracks designed for learners worldwide — 12 weeks of
            live one-on-one coaching with a clear step-by-step roadmap.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PROGRAMS.map((program) => (
            <article
              key={program.id}
              className="group flex flex-col justify-between rounded-2xl border border-brand-navy/10 bg-white p-7 transition-all duration-250 ease-out hover:scale-[0.985] hover:border-brand-pink/35 hover:shadow-[0_14px_34px_rgba(20,35,94,0.09)]"
            >
              <div>
                {renderProgramBanner(program.id)}

                <p className="mt-5 text-[12px] font-bold uppercase tracking-[0.06em] text-brand-blue">
                  {program.stage}
                </p>

                <h3 className="mt-1.5 font-display text-[23px] font-extrabold leading-snug text-brand-navy">
                  {program.subject}
                </h3>

                <div className="mt-4 flex items-center justify-between gap-3 border-y border-brand-navy/8 py-3 text-[13.5px] tabular-nums">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-brand-navy">
                    <CalendarClock
                      className="h-4 w-4 text-brand-blue"
                      aria-hidden="true"
                    />
                    {program.duration}
                  </span>
                  <span className="text-slate-600">{program.sessions}</span>
                </div>

                <div className="mt-3.5 flex items-center gap-2 text-[13.5px] font-bold text-brand-pink">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <span>80% score guarantee</span>
                </div>

                <ul className="mt-5 space-y-3">
                  {program.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14.5px] leading-snug text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-brand-navy/8 pt-5">
                <button
                  type="button"
                  onClick={() => onSelectProgram(program.id)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-[14px] font-bold text-brand-blue transition-colors hover:text-brand-pink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
                >
                  {program.selectLabel}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
                <a
                  href="#roadmap"
                  onClick={() => setActiveRoadmapId(program.id)}
                  className="text-[13px] font-semibold text-slate-500 underline-offset-4 transition-colors hover:text-brand-navy hover:underline"
                >
                  View roadmap
                </a>
              </div>
            </article>
          ))}
        </div>

        <div
          id="roadmap"
          className="mt-14 scroll-mt-24 rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-[0_10px_30px_rgba(20,35,94,0.05)] sm:p-8 lg:p-10"
        >
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-brand-pink">
                Course roadmap
              </p>
              <h3 className="mt-2 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-extrabold leading-tight text-brand-navy">
                {activeProgram.subject} — {activeProgram.duration} plan
              </h3>
              <p className="mt-1.5 text-[14.5px] text-slate-600 tabular-nums">
                {activeProgram.sessions} · flexible global time zones
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Choose a course roadmap"
              className="inline-flex flex-wrap gap-1.5 rounded-xl bg-brand-pale p-1.5"
            >
              {PROGRAMS.map((program) => {
                const isActive = program.id === activeRoadmapId;
                return (
                  <button
                    key={program.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveRoadmapId(program.id)}
                    className={`cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-[13.5px] font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-brand-blue ${
                      isActive
                        ? 'bg-brand-navy text-white shadow-sm'
                        : 'text-brand-navy/75 hover:text-brand-navy'
                    }`}
                  >
                    {program.subject === 'Artificial Intelligence'
                      ? 'AI'
                      : program.subject}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {activeProgram.roadmap.map((step, index) => (
              <div
                key={step.phase}
                className="flex flex-col rounded-2xl border border-brand-navy/10 bg-brand-pale/70 p-5 transition-all duration-200 hover:border-brand-blue/35 hover:bg-white"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-[12px] font-bold uppercase tracking-[0.06em] text-brand-pink">
                    {step.phase}
                  </span>
                  <span className="text-[12.5px] font-semibold text-brand-blue tabular-nums">
                    {step.duration}
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-navy text-[12px] font-bold text-white tabular-nums">
                    {index + 1}
                  </span>
                  <h4 className="font-display text-[16px] font-bold leading-snug text-brand-navy">
                    {step.title}
                  </h4>
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-slate-600">
                  {step.topics}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl bg-brand-navy px-7 py-7 text-white shadow-[0_14px_36px_rgba(20,35,94,0.16)] sm:flex-row sm:items-center sm:px-9 sm:py-8">
          <div className="flex items-start gap-5 sm:items-center">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-pink-soft">
              <BookOpen className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-[21px] font-bold leading-snug text-white sm:text-[23px]">
                Not sure which track fits your goals?
              </h3>
              <p className="mt-1 text-[14.5px] text-slate-200">
                Book a free 30-minute demo and we&apos;ll tailor a roadmap for
                your syllabus or career path.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onBookDemoClick}
            className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-brand-pink px-7 text-[14.5px] font-bold text-white shadow-[0_6px_20px_rgba(230,30,110,0.35)] transition-all duration-150 hover:scale-[1.03] hover:bg-brand-pink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-pink-soft"
          >
            Book a Demo
          </button>
        </div>
      </div>
    </section>
  );
}
