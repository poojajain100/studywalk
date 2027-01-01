import { ExternalLink, Mail, Phone } from 'lucide-react';
import {
  CONTACT_INFO,
  REVIEW_LINKS,
  SOCIAL_LINKS,
  type SocialPlatform,
} from '../data/studywalk';
import {
  FacebookIcon,
  InstagramIcon,
  PinterestIcon,
  XIcon,
  YouTubeIcon,
} from './SocialIcons';
import { StudywalkLogo } from './StudywalkLogo';

const FOOTER_LINKS = [
  { href: '#programs', label: 'Programs' },
  { href: '#about', label: 'About' },
  { href: '#tutor', label: 'Tutor' },
  { href: '#contact', label: 'Contact' },
] as const;

function renderSocialIcon(platform: SocialPlatform) {
  switch (platform) {
    case 'instagram':
      return <InstagramIcon className="h-[18px] w-[18px]" />;
    case 'x':
      return <XIcon className="h-[16px] w-[16px]" />;
    case 'pinterest':
      return <PinterestIcon className="h-[18px] w-[18px]" />;
    case 'facebook':
      return <FacebookIcon className="h-[18px] w-[18px]" />;
    case 'youtube':
      return <YouTubeIcon className="h-[18px] w-[18px]" />;
  }
}

export function Footer() {
  return (
    <footer className="bg-brand-navy text-slate-300">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 border-b border-white/12 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#top"
              className="inline-block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-pink-soft"
            >
              <StudywalkLogo variant="dark" showTagline={true} compact={true} />
            </a>
            <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-slate-300">
              Live 1:1 online courses in Statistics, Data Science &amp; AI for
              students and professionals worldwide.
            </p>

            <div className="mt-5 flex flex-col gap-2 text-[14px]">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex w-fit items-center gap-2 text-slate-200 transition-colors hover:text-brand-pink-soft tabular-nums"
              >
                <Phone className="h-4 w-4 text-brand-pink-soft" aria-hidden="true" />
                {CONTACT_INFO.phoneDisplay}
              </a>
              <a
                href={CONTACT_INFO.emailHref}
                className="inline-flex w-fit items-center gap-2 text-slate-200 transition-colors hover:text-brand-pink-soft"
              >
                <Mail className="h-4 w-4 text-brand-pink-soft" aria-hidden="true" />
                {CONTACT_INFO.email}
              </a>
            </div>

            <div className="mt-5 flex items-center gap-2.5" aria-label="Social media">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Studywalk on ${item.label}`}
                  title={item.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-slate-200 transition-colors hover:border-brand-pink-soft hover:bg-brand-pink-soft hover:text-brand-navy focus-visible:outline-2 focus-visible:outline-brand-pink-soft"
                >
                  {renderSocialIcon(item.id)}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-7 lg:justify-items-end">
            <div>
              <h3 className="font-display text-[13px] font-bold tracking-wide text-white">
                Sections
              </h3>
              <nav aria-label="Footer navigation" className="mt-4 flex flex-col gap-2.5">
                {FOOTER_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-[14px] text-slate-300 transition-colors hover:text-brand-pink-soft"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div>
              <h3 className="font-display text-[13px] font-bold tracking-wide text-white">
                Reviews &amp; Profiles
              </h3>
              <div className="mt-4 flex flex-col gap-2.5">
                {REVIEW_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[14px] text-slate-300 transition-colors hover:text-brand-pink-soft"
                  >
                    <span>
                      {item.name}
                      {typeof item.rating === 'number' && (
                        <span className="ml-1.5 text-[12.5px] font-semibold text-brand-pink-soft tabular-nums">
                          {item.rating.toFixed(1)}/5
                        </span>
                      )}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                  </a>
                ))}
                <a
                  href={CONTACT_INFO.crunchbaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[14px] text-slate-300 transition-colors hover:text-brand-pink-soft"
                >
                  Crunchbase (Pooja Jain)
                  <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-[13px] text-slate-400 sm:flex-row sm:items-center">
          <p>© 2026 Studywalk ({CONTACT_INFO.website}). All rights reserved.</p>
          <p>Trusted tuition &amp; data analytics since 2017.</p>
        </div>
      </div>
    </footer>
  );
}
