import { ASSETS } from '../data/studywalk';

interface StudywalkLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  compact?: boolean;
}

export function StudywalkLogo({
  variant = 'light',
  showTagline = true,
  compact = false,
}: StudywalkLogoProps) {
  const isDark = variant === 'dark';
  const wordmarkColor = isDark ? 'text-white' : 'text-brand-navy';
  const taglineColor = isDark ? 'text-slate-300' : 'text-slate-600';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-brand-blue ${
          compact ? 'h-10 w-10' : 'h-11 w-11'
        } ${isDark ? 'ring-1 ring-white/20' : 'ring-1 ring-brand-navy/10'}`}
      >
        <img
          src={ASSETS.logo}
          alt="Studywalk logo"
          referrerPolicy="no-referrer"
          className="h-full w-full scale-[1.12] object-cover"
        />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-[19px]' : 'text-[21px]'
          } ${wordmarkColor}`}
        >
          Study<span className={isDark ? 'text-brand-pink-soft' : 'text-brand-blue'}>walk</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[11px] font-medium tracking-[0.02em] whitespace-nowrap ${taglineColor}`}
          >
            Learn. Practice. Excel.
          </span>
        )}
      </span>
    </span>
  );
}
