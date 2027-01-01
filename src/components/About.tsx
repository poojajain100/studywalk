import { Eye, Sparkles, Target } from 'lucide-react';
import { ABOUT_PILLARS, ASSETS } from '../data/studywalk';
import { ResilientImage } from './ResilientImage';

function renderPillarIcon(id: string) {
  switch (id) {
    case 'concept-first':
      return <Sparkles className="h-5 w-5 text-brand-pink" strokeWidth={1.9} aria-hidden="true" />;
    case 'measurable-progress':
      return <Target className="h-5 w-5 text-brand-pink" strokeWidth={1.9} aria-hidden="true" />;
    default:
      return <Eye className="h-5 w-5 text-brand-pink" strokeWidth={1.9} aria-hidden="true" />;
  }
}

export function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-brand-blue">
              About Studywalk
            </p>
            <h2 className="mt-2.5 text-balance font-display text-[clamp(1.9rem,3.1vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-brand-navy">
              An EdTech journey built on{' '}
              <span className="text-brand-pink">clarity and care</span>
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-[1.7] text-slate-700">
              Studywalk began in 2017 as an EdTech platform providing tutoring
              and data analytics solutions to students, businesses, and startups
              until September 2022, helping hundreds of learners across the USA,
              Australia, UK, and India.
            </p>
            <p className="mt-3.5 max-w-xl text-[16px] leading-[1.7] text-slate-700">
              From January 2027, Studywalk focuses exclusively on global live
              1:1 teaching in Statistics (Graduation &amp; Post Graduation),
              Data Science, and Artificial Intelligence — combining patient
              concept-building with structured roadmaps and measurable progress.
            </p>

            <div className="mt-9 space-y-5">
              {ABOUT_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="group flex items-start gap-4 rounded-xl transition-colors"
                >
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-pink-tint transition-transform duration-200 group-hover:scale-105">
                    {renderPillarIcon(pillar.id)}
                  </div>
                  <div>
                    <h3 className="font-display text-[17px] font-bold text-brand-navy">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-[14.5px] leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative pb-6 pl-0 sm:pl-6 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-brand-navy/10 bg-brand-pale">
              <div className="aspect-[4/3.6] w-full overflow-hidden">
                <ResilientImage
                  src={ASSETS.aboutDesk}
                  alt="Clean light oak tutoring desk with a coordinate plane sketch, math notebooks, and royal blue and amber index tabs"
                  fallbackTitle="Clarity & Care in Every Lesson"
                  fallbackTone="light"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="relative -mt-12 ml-4 w-fit rounded-2xl bg-brand-navy px-6 py-4 text-white shadow-[0_14px_32px_rgba(20,35,94,0.22)] sm:absolute sm:bottom-0 sm:left-0 sm:mt-0 sm:ml-0">
              <div className="font-display text-[26px] font-extrabold leading-tight text-brand-pink-soft tabular-nums">
                Since 2017
              </div>
              <p className="mt-0.5 text-[13.5px] text-slate-200">
                Guiding learners across every level
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
