import { useState } from 'react';
import { Shield } from 'lucide-react';
import { ACADEMY_ASSETS, ACADEMY_INFO } from '../data/academyData';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle = ACADEMY_INFO.shortName,
  loading = 'lazy',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1B3B] via-[#13294B] to-[#071229] text-white p-6 text-center ${className}`}
      >
        <Shield className="w-10 h-10 text-[#C69214] mb-3" strokeWidth={1.5} />
        <span className="font-display text-lg font-semibold tracking-wide text-white">
          {fallbackTitle}
        </span>
        <span className="text-xs text-slate-300 mt-1">
          Traditional Indian Silambam
        </span>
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
      className={className}
    />
  );
}

interface AcademyCrestProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function AcademyCrest({ size = 'md', className = '' }: AcademyCrestProps) {
  const dimensions =
    size === 'sm'
      ? 'w-10 h-10'
      : size === 'lg'
        ? 'w-24 h-24'
        : size === 'xl'
          ? 'w-44 h-44 sm:w-52 sm:h-52'
          : 'w-14 h-14';

  return (
    <div
      className={`overflow-hidden rounded-full bg-white border border-[#C69214]/45 shrink-0 ${dimensions} ${className}`}
    >
      <ImageWithFallback
        src={ACADEMY_ASSETS.crest}
        alt={`${ACADEMY_INFO.fullName} Logo`}
        loading="eager"
        className="w-full h-full object-cover scale-[1.03]"
        fallbackTitle={ACADEMY_INFO.shortName}
      />
    </div>
  );
}
