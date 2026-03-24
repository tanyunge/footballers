'use client';

import Image from 'next/image';

interface TeamLogoProps {
  logo: string;
  name: string;
}

export default function TeamLogo({ name }: TeamLogoProps) {
  return (
    <div className="w-6 h-6 flex items-center justify-center">
      <Image
        src="/footballsers_logo/footballers_logo.png"
        alt={name}
        width={24}
        height={24}
        className="w-6 h-6 object-contain"
        unoptimized
      />
    </div>
  );
}
