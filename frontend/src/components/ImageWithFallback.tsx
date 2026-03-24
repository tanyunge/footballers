'use client';

import Image from 'next/image';
import { useState } from 'react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  fallbackSeed: string;
  fallbackSize?: string;
}

export default function ImageWithFallback({
  src,
  alt,
  className,
  imageClassName,
  fallbackSeed,
  fallbackSize = '600/400'
}: ImageWithFallbackProps) {
  const [currentSrc, setCurrentSrc] = useState(src);

  return (
    <div className={`relative overflow-hidden ${className ?? ''}`}>
      <Image
        src={currentSrc}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 960px, 100vw"
        className={imageClassName ?? 'object-cover'}
        onError={() => {
          const fallbackSrc = `https://picsum.photos/seed/${fallbackSeed}/${fallbackSize}`;

          if (currentSrc !== fallbackSrc) {
            setCurrentSrc(fallbackSrc);
          }
        }}
      />
    </div>
  );
}
