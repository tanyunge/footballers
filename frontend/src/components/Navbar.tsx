'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import Logo from './Logo';

const navigation = [
  { href: '/', label: 'Home' },
  { href: '/worldcup', label: 'World Cup 2026' },
  { href: '/articles', label: 'Insights' },
  { href: '/about', label: 'About' },
  { href: '/cooperation', label: 'Cooperation' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActiveLink = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }

    return pathname?.startsWith(href);
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-white/10 bg-[#08100d]/90 shadow-[0_14px_44px_rgba(0,0,0,0.28)] backdrop-blur-xl'
          : 'bg-[#07100c]/34 backdrop-blur-md'
      }`}
    >
      <nav className="container-shell">
        <div className="flex h-22 items-center justify-between gap-6 md:h-24">
          <Link href="/" className="flex items-center gap-4 transition-transform duration-300 hover:scale-[1.01]">
            <Logo />
            <div className="hidden sm:block">
              <div className="text-[1.12rem] font-bold tracking-[0.012em] text-white">Footballers</div>
              <div className="mt-1 text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[#c2efd3]">
                Where football meets opportunity
              </div>
            </div>
          </Link>

          <div className="hidden items-center gap-2 rounded-full border border-white/8 bg-white/[0.04] p-1.5 shadow-[0_10px_28px_rgba(0,0,0,0.16)] lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`rounded-full px-5 py-2.5 text-[1.02rem] font-semibold tracking-[0.01em] transition-all duration-200 ${
                  isActiveLink(item.href)
                    ? 'bg-[#173326] text-white shadow-[0_8px_22px_rgba(84,184,126,0.16)]'
                    : 'text-[#e2e8e4] hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="inline-flex h-12 w-auto items-center justify-center rounded-full border border-white/12 bg-white/[0.08] px-5 text-white lg:hidden"
            onClick={() => setIsMobileMenuOpen((value) => !value)}
            aria-label="Toggle navigation"
          >
            <span className="text-[1rem] font-semibold tracking-[0.01em]">{isMobileMenuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="glass-panel mb-4 p-4 lg:hidden">
            <div className="flex flex-col gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`rounded-2xl px-4 py-3.5 text-[1.02rem] font-semibold tracking-[0.01em] transition-colors ${
                    isActiveLink(item.href)
                      ? 'bg-[#173326] text-white'
                      : 'text-[#e2e8e4] hover:bg-white/5 hover:text-white'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
