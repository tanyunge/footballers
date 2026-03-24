'use client';
/* eslint-disable @next/next/no-img-element */

import { useState } from 'react';

interface FlagImageProps {
  countryCode: string;
  countryName: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

export default function FlagImage({ countryCode, countryName, size = 'medium', className = '' }: FlagImageProps) {
  const [imageError, setImageError] = useState(false);

  const sizeMap = {
    small: 'h-10 w-16',
    medium: 'h-12 w-20',
    large: 'h-20 w-32'
  };

  const dimensions = {
    small: { width: 64, height: 40 },
    medium: { width: 80, height: 48 },
    large: { width: 128, height: 80 }
  };

  const handleImageError = () => {
    if (!imageError) {
      setImageError(true);
    }
  };

  if (imageError) {
    return (
      <div
        className={`${sizeMap[size]} inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[0.45rem] bg-[#f3f5f2] text-[#0d1512] ${className}`}
      >
        <span className="text-lg font-bold text-[#0d1512]">
          {countryCode.toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`${sizeMap[size]} inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[0.45rem] bg-transparent ${className}`}
    >
      <img
        src={`https://flagcdn.com/${countryCode}.svg`}
        alt={`${countryName} flag`}
        width={dimensions[size].width}
        height={dimensions[size].height}
        className="block h-full w-full object-cover"
        onError={handleImageError}
        loading="lazy"
        draggable={false}
      />
    </div>
  );
}
