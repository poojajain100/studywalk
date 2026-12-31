import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import { ASSETS, CONTACT_INFO, EDUCATION, TIMELINE } from '../data/studywalk';
import { ResilientImage } from './ResilientImage';

export function Tutor() {
  return (
    <section
      id="tutor"
      className="relative overflow-hidden bg-brand-navy py-20 text-white lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 h-[380px] w-[380px] rounded-full bg-brand-blue/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-brand-navy-soft">
              <div className="w-full overflow-hidden bg-white">
                <ResilientImage
                  src={ASSETS.tutorPortrait}
                  alt="Portrait of Pooja Jain, Founder and Lead Tutor at Studywalk"
                  fallbackTitle="Pooja Jain — Founder & Lead Tutor"
                  fallbackTone="light"
                  objectPosition="50% 0%"
                  className="block h-auto w-full"
                />
              </div>
              <div className="border-t border-white/12 px-6 py-5">
                <h3 className="font-display text-[22px] font-bold text-white">
                  Pooja Jain
                </h3>
                <p className="mt-1 text-[14.5px] font-medium text-brand-yellow">
                  Founder &amp; Lead Tutor
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-slate-300">
                  M.Sc. Statistics, University of Delhi · Independent Data
                  Scientist · Teaching &amp; mentoring students since 2014.
                </p>
                <a
                  href={CONTACT_INFO.crunchbaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-brand-yellow transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow"
                >
                  View Crunchbase profile
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[13px] font-semibold tracking-wide text-brand-yellow">
              Meet the tutor
            </p>
            <h2 className="mt-2.5 text-balance font-display text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white">
              Learn from a Delhi University statistics rank holder
            </h2>
            <p className="mt-4 max-w-2xl text-[16px] leading-[1.7] text-slate-200">
              Over a decade of teaching and industry experience in maths,
              statistics and data science—bringing academic rigour together with
              patient, step-by-step explanations.
            </p>

            <div className="mt-10">
              <div className="mb-4 flex items-center gap-2.5 text-[15px] font-bold text-white">
                <GraduationCap
                  className="h-5 w-5 text-brand-yellow"
                  aria-hidden="true"
                />
                <h3>Education</h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.id}
                    className="rounded-xl border border-white/12 bg-white/[0.05] p-5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-[17px] font-bold text-white">
                        {edu.degree}
                      </span>
                      <span className="shrink-0 text-[13.5px] font-semibold text-brand-yellow tabular-nums">
                        {edu.year}
                      </span>
                    </div>
                    <p className="mt-2 text-[14px] leading-snug text-slate-200">
                      {edu.institution}
                    </p>
                    <div className="mt-3 flex items-center gap-2 text-[13.5px] font-medium text-slate-200 tabular-nums">
                      <span>Score: {edu.score}</span>
                    </div>
                    {edu.distinction && (
                      <p className="mt-2.5 flex items-start gap-2 border-t border-white/10 pt-2.5 text-[13px] leading-snug text-brand-yellow">
                        <Award
                          className="mt-0.5 h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{edu.distinction}</span>
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-11">
              <h3 className="mb-6 font-display text-[15px] font-bold text-white">
                Experience &amp; timeline
              </h3>

              <ol className="relative space-y-6 border-l border-white/20 pl-6">
                {TIMELINE.map((entry, idx) => (
                  <li key={entry.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-brand-navy ${
                        idx === 0 ? 'bg-brand-yellow' : 'bg-brand-blue'
                      }`}
                    />
                    <div className="text-[13px] font-semibold text-brand-yellow tabular-nums">
                      {entry.period}
                    </div>
                    <h4 className="mt-1 font-display text-[17px] font-bold text-white">
                      {entry.role}
                      <span className="font-sans font-normal text-slate-300">
                        {' '}
                        · {entry.organization}
                      </span>
                    </h4>
                    {entry.description && (
                      <p className="mt-1.5 max-w-xl text-[14.5px] leading-relaxed text-slate-300">
                        {entry.description}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
