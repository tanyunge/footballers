'use client';

interface TeamLogoProps {
  logo: string;
  name: string;
}

export default function TeamLogo({ logo, name }: TeamLogoProps) {
  return (
    <div className="w-6 h-6 flex items-center justify-center">
      <img 
        src={logo} 
        alt={name} 
        className="w-6 h-6 object-contain" 
        loading="lazy"
      />
    </div>
  );
}
