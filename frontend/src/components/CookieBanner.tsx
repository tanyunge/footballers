'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

const COOKIE_KEY = 'footballers-cookie-consent';

export default function CookieBanner() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const storedValue = window.localStorage.getItem(COOKIE_KEY);
      if (!storedValue) {
        setIsVisible(true);
      }
    } catch {
      setIsVisible(true);
    }
  }, []);

  const updateConsent = (value: 'accepted' | 'rejected') => {
    try {
      window.localStorage.setItem(COOKIE_KEY, value);
    } catch {
      // Ignore storage failures and simply hide the banner.
    }
    setIsVisible(false);
  };

  const openCookieSettings = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('legal', 'cookies');
    const nextUrl = `${pathname}?${params.toString()}`;
    router.replace(nextUrl, { scroll: false });
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-4 pb-4 sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 rounded-[1.25rem] border border-white/10 bg-[rgba(9,17,14,0.92)] px-4 py-4 text-sm text-[#a4afa9] shadow-[0_-12px_40px_rgba(0,0,0,0.24)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <p className="leading-6">
          Footballers uses cookies and similar technologies to improve site performance, understand
          audience usage, and support essential site functions.
        </p>
        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={openCookieSettings}
            className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-[#aeb8b2] transition-colors hover:border-white/16 hover:text-white"
          >
            Manage
          </button>
          <button
            type="button"
            onClick={() => updateConsent('rejected')}
            className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-[#aeb8b2] transition-colors hover:border-white/16 hover:text-white"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => updateConsent('accepted')}
            className="rounded-full bg-[#1f8f66] px-3.5 py-1.5 text-sm font-medium text-white transition-colors hover:bg-[#23996f]"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
