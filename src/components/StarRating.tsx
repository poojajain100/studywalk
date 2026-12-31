interface StarRatingProps {
  rating: number;
  max?: number;
  size?: number;
  label?: string;
}

const STAR_PATH =
  'M12 2.25l2.92 5.91 6.53.95-4.72 4.6 1.11 6.5L12 17.14l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z';

export function StarRating({
  rating,
  max = 5,
  size = 16,
  label,
}: StarRatingProps) {
  const safeRating = Math.max(0, Math.min(max, rating));

  return (
    <span
      className="inline-flex items-center gap-0.5"
      role="img"
      aria-label={label ?? `${safeRating} out of ${max} stars`}
    >
      {Array.from({ length: max }).map((_, index) => {
        const fillFraction = Math.max(0, Math.min(1, safeRating - index));
        const fillPercent = `${Math.round(fillFraction * 100)}%`;

        return (
          <span
            key={index}
            className="relative inline-block shrink-0"
            style={{ width: size, height: size }}
          >
            <svg
              viewBox="0 0 24 24"
              className="block h-full w-full text-slate-200"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d={STAR_PATH} />
            </svg>
            {fillFraction > 0 && (
              <span
                className="pointer-events-none absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: fillPercent }}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="block text-brand-orange"
                  style={{ width: size, height: size }}
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d={STAR_PATH} />
                </svg>
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}
