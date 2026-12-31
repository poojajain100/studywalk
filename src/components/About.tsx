import { ABOUT_PILLARS, ASSETS } from '../data/studywalk';
import { ResilientImage } from './ResilientImage';

export function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-[13px] font-semibold tracking-wide text-brand-blue">
              About Studywalk
            </p>
            <h2 className="mt-2.5 text-balance font-display text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.02em] text-brand-navy">
              An EdTech journey built on clarity and care
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-[1.7] text-slate-700">
              Studywalk began in 2017 as an EdTech platform and data analytics
              service and has helped hundreds of learners. Whether a child is
              learning early numbers or a postgraduate is preparing for
              statistical inference, every lesson stays calm, logical, and
              built around understanding.
            </p>

            <div className="mt-10 divide-y divide-brand-navy/10 border-t border-b border-brand-navy/10">
              {ABOUT_PILLARS.map((pillar) => (
                <div key={pillar.id} className="flex gap-5 py-6">
                  <span className="shrink-0 font-display text-[14px] font-bold text-brand-blue tabular-nums pt-0.5">
                    {pillar.number}.
                  </span>
                  <div>
                    <h3 className="font-display text-[18px] font-bold text-brand-navy">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col lg:col-span-6">
            <div className="relative flex-1 min-h-[280px] overflow-hidden rounded-2xl border border-brand-navy/10 bg-brand-pale">
              <ResilientImage
                src={ASSETS.aboutDesk}
                alt="Clean light oak tutoring desk with a coordinate plane sketch, math notebooks, and royal blue and amber index tabs"
                fallbackTitle="Clarity & Care in Every Lesson"
                fallbackTone="light"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-brand-navy/10 bg-brand-pale px-5 py-4">
                <div className="font-display text-[22px] font-extrabold text-brand-navy tabular-nums">
                  Since 2017
                </div>
                <p className="mt-1 text-[13.5px] text-slate-600">
                  EdTech platform &amp; data analytics roots
                </p>
              </div>
              <div className="rounded-xl border border-brand-navy/10 bg-brand-pale px-5 py-4">
                <div className="font-display text-[22px] font-extrabold text-brand-navy">
                  Hundreds
                </div>
                <p className="mt-1 text-[13.5px] text-slate-600">
                  of learners supported across levels
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
