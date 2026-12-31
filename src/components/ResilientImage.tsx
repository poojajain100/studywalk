import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackTone?: 'dark' | 'light';
  objectPosition?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackTone = 'light',
  objectPosition = 'center',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 p-6 text-center ${
          fallbackTone === 'dark'
            ? 'bg-brand-navy-soft text-white/80'
            : 'bg-brand-pale text-brand-navy/70'
        } ${className}`}
      >
        <BookOpen
          className={`h-8 w-8 ${
            fallbackTone === 'dark' ? 'text-brand-pink-soft' : 'text-brand-blue'
          }`}
          strokeWidth={1.6}
        />
        <span className="text-sm font-medium">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={className}
    />
  );
}
