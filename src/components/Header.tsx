import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS } from '../data/studywalk';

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
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const handleDemoClick = () => {
    setMobileOpen(false);
    onBookDemoClick();
  };

  const solidHeader = isScrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        solidHeader
          ? 'border-b border-brand-navy/10 bg-white/95 shadow-[0_6px_24px_rgba(7,16,74,0.06)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#top"
          aria-label="Studywalk — Learn. Practice. Excel."
          className="inline-flex shrink-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-pink-soft"
        >
          <span
            className={`relative inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-brand-blue ${
              solidHeader ? 'ring-1 ring-brand-navy/10' : 'ring-1 ring-white/25'
            }`}
          >
            <img
              src={ASSETS.logo}
              alt="Studywalk logo"
              referrerPolicy="no-referrer"
              className="h-full w-full scale-[1.12] object-cover"
            />
          </span>
          <span
            className={`whitespace-nowrap text-[14.5px] font-semibold tracking-[0.01em] transition-colors duration-200 ${
              solidHeader ? 'text-brand-pink' : 'text-white/95'
            }`}
          >
            Learn. Practice. Excel.
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <nav aria-label="Primary navigation" className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap shrink-0 text-[15px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                  solidHeader
                    ? 'text-brand-navy/85 hover:text-brand-blue focus-visible:outline-brand-blue'
                    : 'text-white/90 hover:text-brand-pink-soft focus-visible:outline-brand-pink-soft'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={handleDemoClick}
            className="whitespace-nowrap shrink-0 cursor-pointer rounded-full bg-brand-pink px-6 py-2.5 text-[14px] font-bold text-white shadow-[0_6px_18px_rgba(230,30,110,0.3)] transition-all duration-150 hover:scale-[1.03] hover:bg-brand-pink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-pink-soft"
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
          className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-brand-pink-soft md:hidden ${
            solidHeader
              ? 'border-brand-navy/15 text-brand-navy hover:bg-brand-pale'
              : 'border-white/25 text-white hover:bg-white/10'
          }`}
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
              className="mt-2 flex h-11 w-full cursor-pointer items-center justify-center rounded-full bg-brand-pink px-5 text-[15px] font-bold text-white transition-colors hover:bg-brand-pink-hover"
            >
              Book a Demo
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
