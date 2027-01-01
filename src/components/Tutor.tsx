import { Briefcase, ExternalLink, GraduationCap, MapPin } from 'lucide-react';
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
        className="pointer-events-none absolute -left-32 top-24 h-[420px] w-[420px] rounded-full bg-brand-blue/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-[320px] w-[320px] rounded-full bg-brand-pink/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-sm">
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
                <h3 className="font-display text-[22px] font-extrabold text-white">
                  Pooja Jain
                </h3>
                <p className="mt-1 text-[14px] font-semibold text-brand-pink-soft">
                  Founder &amp; Lead Tutor, Studywalk
                </p>
                <p className="mt-2.5 flex items-center gap-1.5 text-[13.5px] text-slate-300">
                  <MapPin className="h-4 w-4 shrink-0 text-brand-pink-soft" aria-hidden="true" />
                  <span>Global Online · Based in India</span>
                </p>
                <a
                  href={CONTACT_INFO.crunchbaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-brand-pink-soft transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-pink-soft"
                >
                  View Crunchbase profile
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-brand-pink-soft">
              Meet your tutor
            </p>
            <h2 className="mt-2.5 text-balance font-display text-[clamp(1.9rem,3.2vw,2.65rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-white">
              Learn from a Delhi University statistics rank holder
            </h2>
            <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.7] text-slate-200">
              Pooja Jain brings over a decade of teaching and industry
              experience in statistics, data science, and AI to every session.
              She mentors undergraduate, postgraduate, and working learners
              worldwide — connecting mathematical rigour with real-world
              projects.
            </p>

            <div className="mt-10 grid items-start gap-8 md:grid-cols-2 lg:gap-10">
              <div>
                <h3 className="mb-5 flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.08em] text-brand-pink-soft">
                  <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Education</span>
                </h3>

                <div className="space-y-4">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.id}
                      className="rounded-2xl border border-white/15 bg-white/[0.05] p-5 transition-all duration-200 hover:border-brand-pink-soft/45 hover:bg-white/[0.08]"
                    >
                      <h4 className="font-display text-[17px] font-bold text-white">
                        {edu.degree}
                      </h4>
                      <p className="mt-1.5 text-[14px] leading-snug text-slate-300">
                        {edu.institution}
                      </p>
                      <p className="mt-3 text-[13px] font-semibold leading-snug text-brand-pink-soft tabular-nums">
                        {edu.year} · {edu.score}
                        {edu.distinction ? ` · ${edu.distinction}` : ''}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-5 flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.08em] text-brand-pink-soft">
                  <Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Experience &amp; Timeline</span>
                </h3>

                <ol className="relative space-y-5 border-l border-white/20 pl-6">
                  {TIMELINE.map((entry, idx) => (
                    <li key={entry.id} className="relative">
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-brand-navy ${
                          idx === 0 ? 'bg-brand-pink-soft' : 'bg-brand-pink'
                        }`}
                      />
                      <h4 className="font-display text-[15.5px] font-bold leading-snug text-white">
                        {entry.role}
                        <span className="font-sans font-medium text-slate-200">
                          {' '}
                          — {entry.organization}
                        </span>
                      </h4>
                      {entry.description && (
                        <p className="mt-1 text-[13.5px] leading-relaxed text-slate-300">
                          {entry.description}
                        </p>
                      )}
                      <div className="mt-1.5 text-[12.5px] font-semibold text-brand-pink-soft tabular-nums">
                        {entry.period}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
