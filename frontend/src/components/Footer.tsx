import Link from 'next/link';

import Logo from './Logo';

const editorialLinks = [
  { href: '/worldcup', label: 'World Cup 2026' },
  { href: '/articles', label: 'Insights' },
];

const companyLinks = [
  { href: '/about', label: 'About' },
  { href: '/cooperation', label: 'Cooperation' },
  { href: '/contact', label: 'Contact' },
];

const archiveLinks = [
  { href: '/worldcup/history', label: 'World Cup History' },
  { href: '/worldcup/host-cities', label: 'Host Cities' },
  { href: '/worldcup/teams', label: 'Team Profiles' },
  { href: '/worldcup/legends', label: 'Legends' },
];

export default function Footer() {

  return (
    <footer className="mt-auto border-t border-white/8 bg-[#09110e]">
      <div className="container-shell pb-6 pt-[5.5rem] md:pb-8 md:pt-[6rem]">
        <section className="relative -mt-4 mr-auto max-w-3xl overflow-hidden rounded-[1.35rem] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.012))] px-4 py-4 shadow-[0_14px_34px_rgba(0,0,0,0.12)] md:-mt-5 md:px-5 md:py-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(84,184,126,0.11),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.03),_transparent_28%)]" />
          <div className="relative grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="text-[0.67rem] font-medium uppercase tracking-[0.24em] text-[#84998d]">
                Contact
              </div>
              <h2 className="mt-2.5 max-w-xl text-[1.28rem] font-medium leading-[1.12] tracking-[-0.03em] text-[#dce2de] md:text-[1.65rem]">
                Have a football project worth talking about?
              </h2>
              <p className="mt-2.5 max-w-md text-[0.86rem] leading-5 text-[#86928c]">
                Partnerships, branded work, editorial ideas, and global football campaigns can all start here.
              </p>
            </div>

            <a
              href="mailto:contact@footballers.life"
              className="group flex min-h-[3.6rem] items-center gap-3 rounded-[0.95rem] border border-white/7 bg-[#111917]/88 px-3.5 py-2.5 text-left transition-all hover:border-[#7f9d8c]/18 hover:bg-[#131d1a] lg:min-w-[16.75rem]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[0.8rem] bg-[#1a2521] text-[#83988d]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 6h16v12H4z" />
                  <path d="m4 8 8 6 8-6" />
                </svg>
              </span>
              <div className="min-w-0">
                <div className="text-[0.64rem] font-medium uppercase tracking-[0.2em] text-[#74827b]">
                  Email Us
                </div>
                <div className="mt-0.5 text-[0.86rem] font-medium tracking-[-0.01em] text-[#d4dcd7]">
                  contact@footballers.life
                </div>
              </div>
              <span className="ml-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-[0.8rem] bg-[#1d3029] text-[#cad8d0] transition-all group-hover:translate-x-0.5 group-hover:bg-[#233a31]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </a>
          </div>
        </section>

        <div className="mt-16 grid gap-y-10 lg:grid-cols-[1.16fr_0.72fr_0.72fr_0.72fr] lg:items-start lg:gap-x-6">
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <Logo />
              <div className="space-y-4">
                <div>
                  <div className="font-semibold text-white">Footballers</div>
                  <div className="text-xs uppercase tracking-[0.28em] text-[#9ce0b9]">
                    Where football meets opportunity
                  </div>
                </div>
              </div>
            </div>
            <div className="max-w-sm space-y-1 rounded-[0.65rem] border border-[#28c963]/55 bg-[#0b1612] px-3.5 py-3 text-xs leading-5 text-[#8f9c95]">
              <p>The website is created by Ezone NeoTech Limited</p>
              <p>Registration number: 78288246-000-06-25-5</p>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-[#cbd5cf]">
              Company
            </h3>
            <div className="space-y-3">
              {companyLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block text-sm text-[#8f9c95] transition-colors hover:text-[#dbe4de]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-[#cbd5cf]">
              Editorial
            </h3>
            <div className="space-y-3">
              {editorialLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block text-sm text-[#8f9c95] transition-colors hover:text-[#dbe4de]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-[#cbd5cf]">
              From the Archive
            </h3>
            <div className="space-y-3">
              {archiveLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block text-sm text-[#8f9c95] transition-colors hover:text-[#dbe4de]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/8 pt-6 text-sm text-[#6f7b74]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#66726b]">
            <Link href="?legal=privacy" scroll={false} className="transition-colors hover:text-[#aab5ae]">
              Privacy
            </Link>
            <span aria-hidden="true">&middot;</span>
            <Link href="?legal=terms" scroll={false} className="transition-colors hover:text-[#aab5ae]">
              Terms
            </Link>
            <span aria-hidden="true">&middot;</span>
            <Link href="?legal=cookies" scroll={false} className="transition-colors hover:text-[#aab5ae]">
              Cookies
            </Link>
            <span className="ml-0 sm:ml-3">&copy; 2026 Footballers. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
