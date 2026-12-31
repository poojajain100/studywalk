import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { StudywalkLogo } from './StudywalkLogo';

interface HeaderProps {
  onBookDemoClick: () => void;
}

const NAV_LINKS = [
  { href: '#programs', label: 'Programs' },
  { href: '#about', label: 'About' },
  { href: '#tutor', label: 'Tutor' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Header({ onBookDemoClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const handleDemoClick = () => {
    setMobileOpen(false);
    onBookDemoClick();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-brand-navy/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#top"
          aria-label="Studywalk — Learn. Practice. Excel."
          className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
        >
          <StudywalkLogo variant="light" showTagline={true} />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-[15px] font-medium text-brand-navy/80 transition-colors duration-150 hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <button
            type="button"
            onClick={handleDemoClick}
            className="whitespace-nowrap shrink-0 cursor-pointer rounded-lg bg-brand-orange px-5 py-2.5 text-[14px] font-bold text-brand-navy transition-colors duration-150 hover:bg-brand-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            Book a Demo
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-brand-navy/15 text-brand-navy transition-colors hover:bg-brand-pale focus-visible:outline-2 focus-visible:outline-brand-blue md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-brand-navy/10 bg-white px-5 py-4 shadow-lg md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex h-11 items-center rounded-lg px-3 text-[15px] font-medium text-brand-navy transition-colors hover:bg-brand-pale hover:text-brand-blue"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleDemoClick}
              className="mt-2 flex h-11 w-full cursor-pointer items-center justify-center rounded-lg bg-brand-orange px-5 text-[15px] font-bold text-brand-navy transition-colors hover:bg-brand-yellow"
            >
              Book a Demo
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
