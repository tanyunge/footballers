import Image from 'next/image';

export default function Logo() {
  return (
    <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#102019] to-[#0b1511] shadow-[0_8px_26px_rgba(0,0,0,0.28)]">
      <Image
        src="/footballsers_logo/footballers_logo.png"
        alt="Footballers Logo"
        width={40}
        height={40}
        className="h-9 w-9 object-contain"
        priority
        unoptimized
      />
    </div>
  );
}
