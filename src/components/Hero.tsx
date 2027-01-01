import { ArrowRight, Award, CalendarClock, Globe2, ShieldCheck, Star, Users } from 'lucide-react';
import { ASSETS, HERO_HIGHLIGHTS } from '../data/studywalk';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onBookDemoClick: () => void;
}

function renderHighlightIcon(id: string) {
  switch (id) {
    case 'experience':
      return <Users className="h-5 w-5 text-brand-pink-soft" strokeWidth={1.9} aria-hidden="true" />;
    case 'rank':
      return <Award className="h-5 w-5 text-brand-pink-soft" strokeWidth={1.9} aria-hidden="true" />;
    case 'duration':
      return <CalendarClock className="h-5 w-5 text-brand-pink-soft" strokeWidth={1.9} aria-hidden="true" />;
    default:
      return <Globe2 className="h-5 w-5 text-brand-pink-soft" strokeWidth={1.9} aria-hidden="true" />;
  }
}

export function Hero({ onBookDemoClick }: HeroProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[min(92vh,760px)] items-center overflow-hidden bg-brand-navy text-white"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <ResilientImage
          src={ASSETS.heroDesk}
          alt=""
          fallbackTitle=""
          fallbackTone="dark"
          className="h-full w-full object-cover opacity-[0.16]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#14235E] via-[#14235E]/92 to-[#1B2F7A]/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#14235E]/40 via-transparent to-[#14235E]/65" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[520px] w-[520px] rounded-full bg-brand-blue/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-12 h-[320px] w-[320px] rounded-full bg-brand-pink/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-white/10"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-28 sm:px-8 lg:pb-24 lg:pt-32">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-7 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-4 py-1.5 text-[13px] font-medium text-white/95 backdrop-blur-sm">
              <Star className="h-3.5 w-3.5 text-brand-pink-soft" strokeWidth={2} aria-hidden="true" />
              <span>Trusted tuition &amp; data analytics since 2017</span>
            </div>

            <h1 className="max-w-2xl font-display text-[clamp(2.25rem,4.6vw,3.75rem)] font-extrabold leading-[1.07] tracking-[-0.03em] text-white">
              Master
              <br />
              <span className="text-brand-pink-soft">
                Statistics, Data Science &amp; AI
              </span>
              <br />
              live 1:1, globally
            </h1>

            <p className="mt-6 max-w-xl text-[16.5px] leading-[1.7] text-slate-200 sm:text-[17.5px]">
              Personalised online 1:1 courses for undergraduate, postgraduate,
              and professional learners worldwide — taught directly by a Delhi
              University Statistics rank holder and Data Scientist, with a
              structured 12-week roadmap.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookDemoClick}
                className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand-pink px-7 text-[15px] font-bold text-white shadow-[0_8px_24px_rgba(230,30,110,0.34)] transition-all duration-150 hover:scale-[1.02] hover:bg-brand-pink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-pink-soft"
              >
                Book a Free Demo Class
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#programs"
                className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-full border border-white/30 bg-white/[0.05] px-7 text-[15px] font-semibold text-white transition-all duration-150 hover:border-brand-pink-soft hover:bg-white/[0.1] hover:text-brand-pink-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-pink-soft"
              >
                Explore Courses &amp; Roadmap
              </a>
            </div>

            <p className="mt-6 inline-flex items-center gap-2 text-[14.5px] font-semibold text-brand-pink-soft">
              <ShieldCheck className="h-4 w-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
              <span>80% score guarantee on guided exam &amp; project prep</span>
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              {HERO_HIGHLIGHTS.map((item) => (
                <div
                  key={item.id}
                  className="group rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm transition-all duration-200 hover:border-brand-pink-soft/45 hover:bg-white/[0.11] sm:p-6"
                >
                  <div className="mb-4 inline-flex transition-transform duration-200 group-hover:scale-110">
                    {renderHighlightIcon(item.id)}
                  </div>
                  <div className="font-display text-[24px] font-extrabold leading-tight tracking-tight text-white tabular-nums sm:text-[28px]">
                    {item.value}
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-snug text-slate-200">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
