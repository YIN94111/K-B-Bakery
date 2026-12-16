import React, { useEffect, useState } from 'react';
import { resolveKoboImage } from '../data/koboData';

interface KoboImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const KoboImage: React.FC<KoboImageProps> = ({ src, alt, className = '' }) => {
  const resolvedSrc = resolveKoboImage(src, alt);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [resolvedSrc]);

  if (failed || !resolvedSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full bg-gradient-to-br from-light-secondary-container to-light-surface-container-high flex flex-col items-center justify-center p-2 text-center ${className}`}
      >
        <span
          className="material-symbols-outlined text-title-lg text-light-primary/70"
          aria-hidden="true"
        >
          bakery_dining
        </span>
        <span className="font-label text-label-sm text-light-on-surface-variant truncate max-w-full mt-1">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
