import { ArrowRight } from 'lucide-react';
import { ASSETS, HERO_HIGHLIGHTS } from '../data/studywalk';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onBookDemoClick: () => void;
}

export function Hero({ onBookDemoClick }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-brand-navy text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full bg-brand-blue/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-white/10"
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 lg:pb-20 lg:pt-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-md border border-white/15 bg-white/5 px-3.5 py-1.5 text-[13px] font-medium text-brand-yellow">
              Trusted tuition &amp; data analytics since 2017
            </div>

            <h1 className="max-w-2xl text-balance font-display text-[clamp(2.15rem,4.4vw,3.55rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-white">
              Strong foundations in{' '}
              <span className="text-brand-yellow">Maths &amp; Statistics</span>{' '}
              for every stage of learning
            </h1>

            <p className="mt-6 max-w-xl text-[17px] leading-[1.65] text-slate-200 sm:text-[18px]">
              1:1 tuition in all subjects for Nursery to 8th, Maths for 9th to
              12th, and Statistics for graduation and post graduation.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookDemoClick}
                className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-brand-orange px-6 text-[15px] font-bold text-brand-navy transition-colors duration-150 hover:bg-brand-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow"
              >
                Book a Free Demo Class
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#programs"
                className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-lg border border-white/30 px-6 text-[15px] font-semibold text-white transition-colors duration-150 hover:border-brand-yellow hover:text-brand-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow"
              >
                Explore Programs
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-white/15 bg-brand-navy-soft sm:min-h-[320px] lg:min-h-full">
              <ResilientImage
                src={ASSETS.heroDesk}
                alt="Studywalk mathematics and statistics notebook open on a walnut desk with geometry diagrams and normal distribution graph"
                fallbackTitle="Studywalk 1:1 Maths & Statistics"
                fallbackTone="dark"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy/65 via-brand-navy/10 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 border-t border-white/20 pt-3.5 text-[13px] text-white/95">
                <span className="font-medium">Ashok Vihar, Delhi · Live Online</span>
                <span className="tabular-nums text-brand-yellow">Since 2017</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:mt-14 lg:grid-cols-4 lg:gap-5">
          {HERO_HIGHLIGHTS.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-white/12 bg-white/[0.06] px-5 py-5 transition-colors duration-150 hover:bg-white/[0.09]"
            >
              <div className="font-display text-[26px] font-extrabold leading-tight tracking-tight text-brand-yellow tabular-nums sm:text-[30px]">
                {item.value}
              </div>
              <p className="mt-1.5 text-[14px] leading-snug text-slate-200">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
