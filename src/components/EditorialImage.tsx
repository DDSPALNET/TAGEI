import { useState } from 'react';
import { Landmark } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClassName = '',
  loading = 'lazy',
  fallbackTitle,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#004b00] via-[#006400] to-[#1a3a1a] text-white/90 p-6 text-center ${aspectClassName} ${className}`}
      >
        <Landmark className="w-8 h-8 text-[#D4AF37] mb-3" aria-hidden="true" />
        <p className="font-heading text-sm font-semibold tracking-wide">
          {fallbackTitle || 'TOWN AND GOWN ENGAGEMENT INITIATIVE'}
        </p>
        <p className="text-xs text-white/75 mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${aspectClassName} ${className}`}
    />
  );
}
