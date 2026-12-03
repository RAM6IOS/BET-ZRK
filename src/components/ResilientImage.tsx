import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackCode?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Ouvrage d’Ingénierie BET ZRK',
  fallbackCode = 'BLIDA · ALGÉRIE',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-primary-container text-on-primary overflow-hidden p-6 ${className}`}
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-15 pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="fallback-truss-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" strokeWidth="1" />
              <path d="M 0 32 L 32 0" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#fallback-truss-grid)" />
        </svg>
        <div className="relative z-10 flex flex-col items-center text-center gap-2">
          <span className="material-symbols-outlined text-secondary-container text-[36px]">
            architecture
          </span>
          <span className="font-mono-sm text-mono-sm text-secondary-container uppercase">
            {fallbackCode}
          </span>
          <span className="font-headline-sm text-headline-sm text-on-primary">{fallbackTitle}</span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
