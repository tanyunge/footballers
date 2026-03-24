'use client';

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
    small: 'w-16 h-10',  // 16:10 aspect ratio
    medium: 'w-20 h-12', // 5:3 aspect ratio
    large: 'w-32 h-20'   // 8:5 aspect ratio
  };

  const handleImageError = () => {
    if (!imageError) {
      setImageError(true);
    }
  };

  if (imageError) {
    return (
      <div className={`${sizeMap[size]} bg-blue-600 rounded flex items-center justify-center ${className}`}>
        <span className="text-white text-lg font-bold">
          {countryCode.toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    <div className={`${sizeMap[size]} bg-blue-600 rounded flex items-center justify-center overflow-hidden ${className}`}>
      <img 
        src={`https://flagcdn.com/w320/${countryCode}.png`} 
        alt={`${countryName} flag`} 
        className="w-full h-full object-cover"
        loading="lazy"
        onError={handleImageError}
      />
    </div>
  );
}