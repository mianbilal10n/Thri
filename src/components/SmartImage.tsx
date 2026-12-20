import { useState } from 'react';
import { Footprints } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  filterClassName?: string;
  positionClassName?: string;
  priority?: boolean;
}

/**
 * Lazy-loading image component with skeleton shimmer and styled fallback container.
 */
export function SmartImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  filterClassName = '',
  positionClassName = 'object-center',
  priority = false,
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#F5F4EA] ${containerClassName}`}>
      {!loaded && !hasError && (
        <div
          aria-hidden="true"
          className="absolute inset-0 skeleton-shimmer"
        />
      )}

      {hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#EFEEE3] px-4 text-center text-[#3B3F20]">
          <Footprints className="h-8 w-8 stroke-[1.25] opacity-60" />
          <span className="mt-2 text-[10px] uppercase tracking-[0.18em] opacity-75">
            {alt.slice(0, 32)}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => {
            setHasError(true);
            setLoaded(true);
          }}
          className={`h-full w-full object-cover transition-all duration-500 ease-out ${positionClassName} ${filterClassName} ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${className}`}
        />
      )}
    </div>
  );
}
