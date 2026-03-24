import Link from 'next/link';

import LatestArticles from '@/components/LatestArticles';

const editorialFocus = [
  {
    title: 'Before the Match',
    body: 'Where anticipation builds through content, insights, and fan expectations',
    tone: 'text-[#aeb8a7]',
  },
  {
    title: 'During the Match',
    body: 'Real-time engagement driven by live moments, discussions, and reactions',
    tone: 'text-[#a6b5bc]',
  },
  {
    title: 'Beyond the Match',
    body: 'Continuous engagement across competitions, communities, and football culture',
    tone: 'text-[#b8aea1]',
  },
];

export default function Home() {
  return (
    <>
      <section className="hero-grid relative -mt-20 overflow-hidden pt-20">
        <div
          className="absolute inset-0 scale-[1.08] bg-center bg-no-repeat opacity-78 blur-[1px]"
          style={{
            backgroundImage: "url('/hero-banner/hero-banner.jpg')",
            backgroundPosition: '20% 50%',
            backgroundSize: '132% auto',
          }}
        />
        <div className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(7,11,10,0.38)_0%,rgba(7,11,10,0.18)_28%,rgba(7,11,10,0.06)_56%,transparent_100%)] md:h-28" />
        <div className="absolute inset-y-0 left-0 w-40 bg-[linear-gradient(90deg,rgba(7,11,10,0.72)_0%,rgba(7,11,10,0.42)_24%,rgba(8,13,11,0.14)_60%,transparent_100%)] md:w-56" />
        <div className="absolute inset-y-0 right-0 w-44 bg-[linear-gradient(270deg,rgba(7,11,10,0.72)_0%,rgba(7,11,10,0.46)_22%,rgba(8,13,11,0.16)_62%,transparent_100%)] md:w-64" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,10,9,0.26)_0%,rgba(5,10,9,0.08)_22%,rgba(7,11,10,0.28)_58%,rgba(7,11,10,0.78)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_92%_48%,rgba(8,13,11,0.48)_0%,rgba(8,13,11,0.28)_22%,rgba(8,13,11,0.12)_42%,transparent_68%),linear-gradient(270deg,rgba(8,13,11,0.36)_0%,rgba(8,13,11,0.18)_12%,transparent_36%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_8%_52%,rgba(8,13,11,0.42)_0%,rgba(8,13,11,0.22)_22%,rgba(8,13,11,0.1)_40%,transparent_66%),linear-gradient(180deg,rgba(7,11,10,0.18)_0%,transparent_22%,transparent_72%,rgba(7,11,10,0.28)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(84,184,126,0.1),_transparent_28%),radial-gradient(circle_at_82%_12%,_rgba(217,179,89,0.07),_transparent_22%),radial-gradient(circle_at_50%_58%,_rgba(8,14,12,0.12),_transparent_46%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(6,12,10,0.12)_0%,rgba(6,12,10,0.08)_24%,transparent_52%),radial-gradient(circle_at_center,_transparent_22%,rgba(4,8,7,0.12)_58%,rgba(4,8,7,0.34)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-[linear-gradient(180deg,transparent_0%,rgba(7,11,10,0.24)_26%,rgba(7,11,10,0.56)_68%,rgba(7,11,10,0.94)_100%)] md:h-52" />
        <div className="container-shell relative py-18 md:py-22 lg:py-24">
          <div className="relative mx-auto flex max-w-[33rem] flex-col items-center text-center">
            <div className="pointer-events-none absolute inset-x-[-2.5rem] -inset-y-6 rounded-[2.75rem] bg-[radial-gradient(circle_at_center,rgba(5,10,9,0.58)_0%,rgba(5,10,9,0.34)_42%,rgba(5,10,9,0.12)_66%,transparent_82%)] blur-[2px]" />
            <div className="eyebrow relative inline-flex items-center rounded-full border border-white/12 bg-[#08110d]/58 px-4 py-2 text-[#e4f3ea] shadow-[0_10px_28px_rgba(0,0,0,0.24)] backdrop-blur-sm">
              GLOBAL FOOTBALL
            </div>
            <h1 className="mt-6 text-[clamp(2.35rem,7vw,4.7rem)] font-semibold leading-[0.96] tracking-[-0.05em] text-white">
              <span className="block whitespace-nowrap">Reading football,</span>
              <span className="block whitespace-nowrap">beyond the scoreline</span>
            </h1>
            <p className="mt-5 max-w-[27rem] text-[1.05rem] font-medium leading-8 tracking-[0.012em] text-[#d8e1dc]/88 drop-shadow-[0_1px_8px_rgba(4,8,7,0.18)] md:text-[1.1rem]">
              Across leagues, tournaments, and the World Cup, as it plays out.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 text-sm sm:flex-row sm:justify-center sm:gap-4">
              <Link
                href="/articles"
                className="button-primary !bg-[#97efb8] hover:!bg-[#b2f6cd] hover:!shadow-[0_10px_35px_rgba(151,239,184,0.32)]"
              >
                Explore insights
              </Link>
              <Link
                href="/worldcup"
                className="button-secondary"
              >
                See World Cup Hub
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell relative z-10 -mt-8 pt-14 pb-10 md:-mt-12 md:pt-[4.25rem] md:pb-14">
        <div className="container-shell">
          <div className="mb-8">
            <div className="eyebrow">PLATFORM DYNAMICS</div>
            <h2 className="mt-5 max-w-3xl text-4xl font-bold text-white">
              How Footballers Connect the Game
            </h2>
          </div>

          <div className="mt-4 grid gap-6 lg:grid-cols-3">
            {editorialFocus.map((pillar) => (
              <div key={pillar.title} className="rounded-[1.5rem] border border-white/8 bg-[#0d1412]/85 p-7 shadow-[0_16px_60px_rgba(0,0,0,0.18)]">
                <h3 className="text-2xl font-semibold text-white">{pillar.title}</h3>
                <p className={`mt-3 text-[1rem] leading-7 ${pillar.tone}`}>{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LatestArticles />

      <section id="background-reading" className="section-shell pt-0">
        <div className="container-shell">
          <div className="mb-10">
            <div className="eyebrow">From the Archive</div>
            <h2 className="mt-5 max-w-3xl text-4xl font-bold text-white">
              Background reading
            </h2>
          </div>

          <div className="mb-6 grid gap-6 lg:grid-cols-4">
            <Link href="/worldcup/host-cities" className="soft-card p-6 transition-colors duration-300 hover:border-[#54b87e]/25">
              <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">Cities</div>
              <h3 className="mt-4 text-2xl font-semibold text-white">Host-city moodboard</h3>
              <p className="mt-4 text-sm leading-7 text-[#a0aba5]">
                A tour through the tournament&apos;s North American footprint.
              </p>
            </Link>
            <Link href="/worldcup/records" className="soft-card p-6 transition-colors duration-300 hover:border-[#54b87e]/25">
              <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">Records</div>
              <h3 className="mt-4 text-2xl font-semibold text-white">Tournament benchmarks</h3>
              <p className="mt-4 text-sm leading-7 text-[#a0aba5]">
                Milestones that define the scale of the World Cup.
              </p>
            </Link>
            <Link href="/worldcup/legends" className="soft-card p-6 transition-colors duration-300 hover:border-[#54b87e]/25">
              <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">Legends</div>
              <h3 className="mt-4 text-2xl font-semibold text-white">Great careers in context</h3>
              <p className="mt-4 text-sm leading-7 text-[#a0aba5]">
                Profiles connecting iconic players to eras and tournament memory.
              </p>
            </Link>
            <Link href="/worldcup/rivalries" className="soft-card p-6 transition-colors duration-300 hover:border-[#54b87e]/25">
              <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">Rivalries</div>
              <h3 className="mt-4 text-2xl font-semibold text-white">Matches with history</h3>
              <p className="mt-4 text-sm leading-7 text-[#a0aba5]">
                Pairings that keep reappearing in football&apos;s biggest month.
              </p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
