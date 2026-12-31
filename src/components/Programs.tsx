import {
  ArrowRight,
  Baby,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ShieldCheck,
  Sigma,
} from 'lucide-react';
import { PROGRAMS, type ProgramId } from '../data/studywalk';

interface ProgramsProps {
  onSelectProgram: (programId: ProgramId) => void;
  onBookDemoClick: () => void;
}

function renderProgramBanner(id: ProgramId) {
  if (id === 'nursery-8') {
    return (
      <div className="flex h-11 w-full items-center justify-center rounded-full bg-[#E6EEFF] text-brand-blue transition-colors duration-200 group-hover:bg-[#DCE7FF]">
        <Baby
          className="h-5 w-5 transition-transform duration-250 ease-out group-hover:scale-125"
          strokeWidth={2}
          aria-hidden="true"
        />
      </div>
    );
  }
  if (id === 'class-9-12') {
    return (
      <div className="flex h-11 w-full items-center justify-center rounded-full bg-brand-pink-tint text-brand-pink transition-colors duration-200 group-hover:bg-[#FAD6E5]">
        <Sigma
          className="h-5 w-5 transition-transform duration-250 ease-out group-hover:scale-125"
          strokeWidth={2.2}
          aria-hidden="true"
        />
      </div>
    );
  }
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

export function Programs({ onSelectProgram, onBookDemoClick }: ProgramsProps) {
  return (
    <section
      id="programs"
      className="border-b border-brand-navy/8 bg-brand-pale py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-display text-[clamp(1.95rem,3.3vw,2.65rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-brand-navy">
            The right class for every learner
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-slate-600">
            Structured courses designed for each stage — from early foundations
            to advanced university-level statistics.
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

                <div className="mt-3 flex items-center gap-2 text-[13.5px] font-bold text-brand-pink">
                  <ShieldCheck className="h-4 w-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                  <span>80% marks guarantee</span>
                </div>

                <ul className="mt-5 space-y-3.5">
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

              <button
                type="button"
                onClick={() => onSelectProgram(program.id)}
                className="mt-8 inline-flex cursor-pointer items-center gap-1.5 self-start text-[14px] font-bold text-brand-blue transition-colors hover:text-brand-pink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
              >
                {program.selectLabel}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl bg-brand-navy px-7 py-7 text-white shadow-[0_14px_36px_rgba(20,35,94,0.16)] sm:flex-row sm:items-center sm:px-9 sm:py-8">
          <div className="flex items-start gap-5 sm:items-center">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-pink-soft">
              <BookOpen className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-[21px] font-bold leading-snug text-white sm:text-[23px]">
                Not sure which program fits?
              </h3>
              <p className="mt-1 text-[14.5px] text-slate-200">
                Book a free demo class and we&apos;ll recommend the right
                starting point.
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
