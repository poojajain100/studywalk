import { ArrowRight, Check, MapPin, Monitor } from 'lucide-react';
import {
  ASSETS,
  DELIVERY_MODES,
  PROGRAMS,
  type DeliveryModeId,
  type ProgramId,
} from '../data/studywalk';
import { ResilientImage } from './ResilientImage';

interface ProgramsProps {
  onSelectProgram: (programId: ProgramId) => void;
  onSelectMode: (modeId: DeliveryModeId) => void;
}

export function Programs({ onSelectProgram, onSelectMode }: ProgramsProps) {
  return (
    <section
      id="programs"
      className="border-b border-brand-navy/8 bg-brand-pale py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold tracking-wide text-brand-blue">
            Programs
          </p>
          <h2 className="mt-2.5 text-balance font-display text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.02em] text-brand-navy">
            The right class for every learner
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-slate-700">
            Tailored one-on-one instruction matched to each academic stage, from
            early literacy and numeracy to postgraduate statistical theory.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PROGRAMS.map((program, idx) => (
            <article
              key={program.id}
              className="flex flex-col justify-between rounded-2xl border border-brand-navy/10 bg-white p-7 transition-shadow duration-150 hover:shadow-[0_12px_32px_rgba(7,16,74,0.08)]"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-brand-navy/8 pb-4">
                  <span className="font-display text-[13px] font-bold text-brand-blue tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="text-[13px] font-medium text-slate-600">
                    {program.stage}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[22px] font-bold leading-snug text-brand-navy">
                  {program.subject}
                </h3>

                <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
                  {program.summary}
                </p>

                <ul className="mt-6 space-y-3">
                  {program.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14.5px] leading-snug text-brand-navy/90"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue"
                        strokeWidth={2.5}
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
                className="mt-8 inline-flex cursor-pointer items-center gap-2 self-start border-b-2 border-brand-orange pb-1 text-[14px] font-bold text-brand-navy transition-colors hover:border-brand-blue hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
              >
                {program.selectLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {DELIVERY_MODES.map((mode) => {
            const isOnline = mode.id === 'online';
            return (
              <div
                key={mode.id}
                className={`overflow-hidden rounded-2xl border ${
                  isOnline
                    ? 'border-brand-navy/10 bg-white'
                    : 'border-brand-navy/15 bg-brand-navy text-white'
                }`}
              >
                {isOnline ? (
                  <div className="grid h-full sm:grid-cols-12">
                    <div className="flex flex-col justify-between p-7 sm:col-span-7">
                      <div>
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-pale text-brand-blue">
                          <Monitor className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <h3 className="mt-4 font-display text-[22px] font-bold text-brand-navy">
                          {mode.title}
                        </h3>
                        <p className="mt-1 text-[14px] font-semibold text-brand-blue">
                          {mode.subtitle}
                        </p>
                        <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600">
                          {mode.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectMode(mode.id)}
                        className="mt-6 inline-flex cursor-pointer items-center gap-2 self-start rounded-lg bg-brand-orange px-4 py-2.5 text-[13.5px] font-bold text-brand-navy transition-colors hover:bg-brand-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
                      >
                        {mode.selectLabel}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="relative min-h-[190px] sm:col-span-5">
                      <ResilientImage
                        src={ASSETS.onlineSession}
                        alt="Tidy modern study desk with laptop and stylus ready for a live 1:1 online tuition session"
                        fallbackTitle="Live Online 1:1"
                        fallbackTone="light"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex h-full flex-col justify-between p-7 sm:p-8">
                    <div>
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-brand-yellow">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-display text-[22px] font-bold text-white">
                        {mode.title}
                      </h3>
                      <p className="mt-1 text-[14px] font-semibold text-brand-yellow">
                        {mode.subtitle}
                      </p>
                      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-slate-200">
                        {mode.description}
                      </p>
                      <p className="mt-2 max-w-md text-[14px] leading-relaxed text-slate-300">
                        {mode.detail}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectMode(mode.id)}
                      className="mt-6 inline-flex cursor-pointer items-center gap-2 self-start rounded-lg bg-brand-orange px-4 py-2.5 text-[13.5px] font-bold text-brand-navy transition-colors hover:bg-brand-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow"
                    >
                      {mode.selectLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
