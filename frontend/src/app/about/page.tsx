 'use client';

import { useState } from 'react';

const ecosystemItems = [
  'Match content and insights',
  'Football-focused editorial and data-driven updates',
  'Fan communities and interactive discussions',
  'Sports-related lifestyle scenarios',
];

const audienceItems = [
  'Highly engaged users with strong match-day activity',
  'Core demographic aged 18-44',
  'Strong interest in leagues, analysis, and football-related content',
  'High retention driven by community interaction',
];

const reachRegions = [
  {
    id: 'europe',
    label: 'Europe',
    shortLabel: 'EU',
    detail: 'Top leagues engagement',
    summary: 'Home to the most consistent league-following habits and year-round editorial interest.',
    marker:
      'left-[45%] top-[24%] md:left-[47%] md:top-[23%]',
    card:
      'left-[58%] top-[12%] md:left-[60%] md:top-[11%]',
    align: 'right',
  },
  {
    id: 'latam',
    label: 'LATAM',
    shortLabel: 'LATAM',
    detail: 'High fan interaction',
    summary: 'A football audience defined by intensity, identity, and active match-driven conversation.',
    marker:
      'left-[25%] top-[62%] md:left-[27%] md:top-[61%]',
    card:
      'left-[7%] top-[67%] md:left-[8%] md:top-[66%]',
    align: 'left',
  },
  {
    id: 'sea',
    label: 'SEA',
    shortLabel: 'SEA',
    detail: 'Mobile-first users',
    summary: 'A mobile-shaped audience where lightweight, repeat-touch experiences matter most.',
    marker:
      'left-[75%] top-[48%] md:left-[76%] md:top-[47%]',
    card:
      'left-[74%] top-[61%] md:left-[73%] md:top-[60%]',
    align: 'right',
  },
  {
    id: 'mena',
    label: 'MENA',
    shortLabel: 'MENA',
    detail: 'Rapid growth market',
    summary: 'A fast-moving football market with expanding audience depth and wider commercial attention.',
    marker:
      'left-[58%] top-[38%] md:left-[60%] md:top-[38%]',
    card:
      'left-[60%] top-[26%] md:left-[63%] md:top-[25%]',
    align: 'right',
  },
  {
    id: 'usa',
    label: 'USA',
    shortLabel: 'USA',
    detail: 'A Market football audiences continue to expand alongside strong advertiser demand.',
    summary: '',
    marker:
      'left-[19%] top-[27%] md:left-[21%] md:top-[26%]',
    card:
      'left-[6%] top-[14%] md:left-[8%] md:top-[13%]',
    align: 'left',
  },
];

export default function About() {
  const [activeRegion, setActiveRegion] = useState('europe');
  const sectionLabelClass =
    'inline-flex items-center rounded-full border border-[#54b87e]/18 bg-[#54b87e]/10 px-3 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#bdeccc]';
  const panelLabelClass =
    'inline-flex items-center rounded-full border border-white/[0.07] bg-white/[0.03] px-3 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#b9c9c1]';
  const activeRegionItem = reachRegions.find((region) => region.id === activeRegion) ?? reachRegions[0];

  return (
    <div className="section-shell">
      <div className="container-shell">
        <div className="mx-auto max-w-6xl">
          <section className="relative overflow-hidden border-y border-white/[0.06] py-14 md:py-18 lg:py-20">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute inset-x-0 top-0 h-px bg-white/[0.05]" />
              <div className="absolute -left-20 top-4 h-48 w-48 rounded-full bg-[#54b87e]/7 blur-3xl" />
              <div className="absolute right-0 top-6 h-60 w-60 rounded-full bg-[#d9b359]/5 blur-3xl" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(84,184,126,0.06),transparent_38%)]" />
            </div>

            <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:items-end">
              <div className="max-w-[44rem]">
                <div className="eyebrow">About Us</div>
                <h1 className="mt-6 max-w-[40rem] text-[2.45rem] font-semibold leading-[1.04] text-white md:text-[3.4rem] lg:text-[3.95rem]">
                  <span className="block">A Global Platform</span>
                  <span className="block whitespace-nowrap">Built for Football Fans</span>
                </h1>
                <p className="mt-6 max-w-[38rem] text-lg leading-8 text-[#b7c3bc] md:text-[1.12rem]">
                  Footballers is a sports-focused digital platform centered around football culture,
                  match engagement, and fan-driven communities.
                </p>
                <p className="mt-5 max-w-[40rem] text-lg leading-8 text-[#b7c3bc] md:text-[1.12rem]">
                  Through our <span className="font-semibold text-[#9ce0b9]">proprietary apps</span> and{' '}
                  <span className="font-semibold text-[#9ce0b9]">media channels</span>, we bring fans
                  closer to the game, from updates to interactive experiences built for continuous{' '}
                  <span className="font-semibold text-[#9ce0b9]">engagement</span>.
                </p>
              </div>

              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/[0.06] bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))] p-6">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(84,184,126,0.08),transparent_40%)]" />
                <div className="relative space-y-5">
                  <div className="border-b border-white/[0.06] pb-4">
                    <div className={panelLabelClass}>Platform Focus</div>
                    <p className="mt-3 text-lg leading-7 text-[#dde5df]">Football culture, match energy, and fan communities.</p>
                  </div>
                  <div className="border-b border-white/[0.06] pb-4">
                    <div className={panelLabelClass}>Product Lens</div>
                    <p className="mt-3 text-lg leading-7 text-[#dde5df]">Editorial, apps, updates, and interactive experiences.</p>
                  </div>
                  <div>
                    <div className={panelLabelClass}>Audience Mode</div>
                    <p className="mt-3 text-lg leading-7 text-[#dde5df]">Deep football interest with strong match-day activity.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="pt-10 md:pt-12">
            <div className="relative overflow-hidden rounded-[30px] border border-white/[0.06] bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))] px-8 py-10 md:px-10 md:py-12">
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute left-10 top-0 h-px w-24 bg-white/[0.06]" />
                <div className="absolute right-12 bottom-0 h-px w-20 bg-white/[0.05]" />
                <div className="absolute right-10 top-10 h-36 w-36 rounded-full bg-[#54b87e]/5 blur-3xl" />
              </div>

              <div className="relative">
                <div className={sectionLabelClass}>Our Ecosystem</div>
                <h2 className="mt-4 text-3xl font-medium text-white md:text-[2.45rem]">
                  Built to deliver continuous engagement across the football journey
                </h2>
                <div className="mt-10 grid gap-4 md:grid-cols-2">
                  {ecosystemItems.map((item) => (
                    <article
                      key={item}
                      className="rounded-[1.45rem] border border-white/[0.06] bg-white/[0.02] px-5 py-5"
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-[0.45rem] h-1.5 w-1.5 rounded-full bg-[#84b594]" />
                        <p className="text-[1.02rem] leading-7 text-[#d7dfda]">{item}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="pt-14 md:pt-16">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
              <div className="relative overflow-hidden rounded-[30px] border border-white/[0.06] bg-[linear-gradient(180deg,rgba(255,255,255,0.025),rgba(255,255,255,0.012))] px-8 py-10 md:px-10 md:py-12">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(217,179,89,0.06),transparent_42%)]" />
                <div className="relative">
                  <div className={sectionLabelClass}>Our Audience</div>
                  <h2 className="mt-4 text-3xl font-medium text-white md:text-[2.3rem]">
                    Deeply rooted in football culture
                  </h2>
                  <ul className="mt-8 space-y-4">
                    {audienceItems.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[1.02rem] leading-7 text-[#d7dfda]">
                        <span className="mt-[0.62rem] h-1.5 w-1.5 rounded-full bg-[#84b594]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-[30px] border border-white/[0.06] bg-white/[0.02] px-8 py-10 md:px-10 md:py-12">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(84,184,126,0.08),transparent_42%)]" />
                <div className="relative">
                  <div className={sectionLabelClass}>Global Reach</div>
                  <h2 className="mt-4 text-3xl font-medium text-white md:text-[2.1rem]">
                    Present across key football markets
                  </h2>
                  <p className="mt-6 max-w-2xl text-[1rem] leading-7 text-[#cfd8d3]">
                    With a global footprint across football-led regions, Footballers reaches audiences
                    where daily attention is shaped by match culture, community, and repeat engagement.
                  </p>

                  <div className="mt-8 max-w-[28rem] rounded-[1.7rem] border border-white/[0.07] bg-[linear-gradient(180deg,rgba(255,255,255,0.025),rgba(255,255,255,0.012))]">
                    <div className="p-5 md:p-6">
                        <div className="inline-flex items-center rounded-full border border-white/[0.07] bg-white/[0.03] px-3 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#b9c9c1]">
                          Market Profile
                        </div>

                        <div className="mt-5 border-b border-white/[0.06] pb-5">
                          <h3 className="text-[2rem] font-semibold leading-none text-white">
                            {activeRegionItem.label}
                          </h3>
                          <p className="mt-4 text-[1.02rem] font-medium leading-7 text-[#dce4df]">
                            {activeRegionItem.detail}
                          </p>
                          {activeRegionItem.summary ? (
                            <p className="mt-4 max-w-md text-[0.98rem] leading-7 text-[#9fb0a8]">
                              {activeRegionItem.summary}
                            </p>
                          ) : null}
                        </div>

                        <div className="mt-5 divide-y divide-white/[0.06]">
                          {reachRegions.map((region) => {
                            const isActive = region.id === activeRegion;

                              return (
                                <button
                                  key={region.id}
                                  type="button"
                                  onClick={() => setActiveRegion(region.id)}
                                  className={`flex w-full items-center py-3 text-left transition-colors ${
                                    isActive ? 'text-white' : 'text-[#b8c4be] hover:text-white'
                                  }`}
                                >
                                  <span className="text-sm font-medium uppercase tracking-[0.18em]">
                                    {region.label}
                                  </span>
                                </button>
                              );
                            })}
                        </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
