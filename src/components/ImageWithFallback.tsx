'use client';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackSeed: string;
  fallbackSize?: string;
}

export default function ImageWithFallback({
  src,
  alt,
  className,
  fallbackSeed,
  fallbackSize = '600/400'
}: ImageWithFallbackProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={(e) => {
        const target = e.target as HTMLImageElement;
        target.src = `https://picsum.photos/seed/${fallbackSeed}/${fallbackSize}`;
        target.onerror = null;
      }}
    />
  );
}
