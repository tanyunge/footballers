'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useMemo } from 'react';

import { LEGAL_COPY, type LegalKind } from '@/lib/legal-copy';

const LEGAL_KINDS: LegalKind[] = ['privacy', 'terms', 'cookies'];

export default function LegalModalHost() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const legalKind = useMemo(() => {
    const value = searchParams.get('legal');
    return LEGAL_KINDS.includes(value as LegalKind) ? (value as LegalKind) : null;
  }, [searchParams]);

  const closeModal = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('legal');
    const nextUrl = params.toString() ? `${pathname}?${params.toString()}` : pathname;
    router.replace(nextUrl, { scroll: false });
  }, [pathname, router, searchParams]);

  useEffect(() => {
    if (!legalKind) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [closeModal, legalKind]);

  if (!legalKind) {
    return null;
  }

  const entry = LEGAL_COPY[legalKind];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <button
        type="button"
        aria-label="Close legal dialog"
        className="absolute inset-0 bg-[rgba(4,7,6,0.72)] backdrop-blur-sm"
        onClick={closeModal}
      />

      <div className="relative z-10 w-full max-w-4xl overflow-hidden rounded-t-[1.9rem] border border-b-0 border-white/10 bg-[linear-gradient(180deg,rgba(15,24,21,0.98),rgba(10,16,14,0.98))] shadow-[0_-18px_60px_rgba(0,0,0,0.38)]">
        <div className="mx-auto h-1.5 w-14 rounded-full bg-white/12 mt-3 mb-1" />
        <div className="flex items-center justify-between border-b border-white/8 px-6 py-4 md:px-8">
          <div>
            <div className="text-[11px] uppercase tracking-[0.28em] text-[#8ca096]">
              {entry.eyebrow}
            </div>
            <h2 className="mt-2 text-2xl font-semibold text-white">{entry.title}</h2>
          </div>
          <button
            type="button"
            onClick={closeModal}
            className="text-sm text-[#9aa6a0] transition-colors hover:text-white"
          >
            Close
          </button>
        </div>

        <div className="max-h-[min(34rem,calc(100vh-6rem))] overflow-y-auto px-6 py-5 md:px-8 md:py-6">
          <div className="space-y-5 text-sm leading-7 text-[#a6b1ab] md:text-base">
            {entry.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
