'use client';

import { Fragment, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import FlagImage from '@/components/FlagImage';
import { teams, worldCup2026Info, worldCupEditions, worldCupFacts } from '@/data/worldcup';

export default function WorldCupPage() {
  const [showAllHistory, setShowAllHistory] = useState(false);
  const hostNations = [
    { code: 'us', name: 'United States', shortName: 'USA', cities: '11 cities' },
    { code: 'ca', name: 'Canada', shortName: 'Canada', cities: '3 cities' },
    { code: 'mx', name: 'Mexico', shortName: 'Mexico', cities: '3 cities' }
  ];
  const heroStats = [
    { label: 'Host Nations', value: '3', detail: 'USA, Canada, Mexico' },
    { label: 'Teams', value: '48', detail: 'largest finals field yet' },
    { label: 'Match Cities', value: '16', detail: 'spread across North America' }
  ];
  const keyInfoTerms = [
    'United States',
    'three countries',
    'First World Cup',
    '48 teams',
    '16 stadiums',
    '16 cities',
    '60 matches',
    'The final',
    'Canada',
    'Mexico',
    '10'
  ];
  const keyInfoPattern = new RegExp(
    `(${keyInfoTerms
      .slice()
      .sort((a, b) => b.length - a.length)
      .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('|')})`,
    'gi'
  );

  const renderHighlightedInfo = (info: string) =>
    info.split(keyInfoPattern).map((part, index) => {
      const isHighlighted = keyInfoTerms.some((term) => term.toLowerCase() === part.toLowerCase());

      if (!isHighlighted) {
        return <Fragment key={`${part}-${index}`}>{part}</Fragment>;
      }

      return (
        <span key={`${part}-${index}`} className="font-semibold text-[#99afa3]">
          {part}
        </span>
      );
    });

  const filteredEditions = showAllHistory
    ? worldCupEditions
    : worldCupEditions.filter((edition) => edition.year >= 2010 && edition.year <= 2022);

  return (
    <div className="section-shell pt-10">
      <div className="container-shell">
        <section className="glass-panel relative overflow-hidden p-0">
          <div className="absolute inset-0">
            <Image
              src="/worldcup/world_cup_page_banner.png"
              alt="World Cup trophy and match ball inside a stadium"
              fill
              priority
              quality={100}
              sizes="(min-width: 1280px) 1200px, (min-width: 768px) 100vw, 100vw"
              className="object-cover object-[center_45%] saturate-[1.02] brightness-[0.76] contrast-[1.12] md:object-[center_38%]"
            />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,10,9,0.16)_0%,rgba(7,10,9,0.34)_48%,rgba(7,10,9,0.8)_100%)] md:bg-[linear-gradient(92deg,rgba(7,10,9,0.88)_0%,rgba(7,10,9,0.58)_34%,rgba(7,10,9,0.18)_70%,rgba(7,10,9,0.22)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(84,184,126,0.12),transparent_34%),radial-gradient(circle_at_82%_24%,rgba(217,179,89,0.12),transparent_28%)]" />
          <div className="absolute inset-y-0 left-0 w-full bg-[linear-gradient(180deg,rgba(7,10,9,0.28)_0%,rgba(7,10,9,0.14)_100%)] md:w-[58%] md:bg-[linear-gradient(110deg,rgba(7,10,9,0.5)_0%,rgba(7,10,9,0.34)_42%,rgba(7,10,9,0)_100%)]" />
          <div className="relative grid gap-8 p-8 md:min-h-[31rem] md:grid-cols-[minmax(0,1.15fr)_19rem] md:items-end md:gap-10 md:p-12">
            <div className="max-w-4xl md:self-start md:pt-4">
              <div className="flex flex-wrap items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[#d7c382]">
                <span className="rounded-full border border-[#d7c382]/30 bg-black/20 px-3 py-2 backdrop-blur-[3px]">
                  2026 FIFA World Cup
                </span>
              </div>
              <h1 className="mt-6 max-w-3xl text-balance text-5xl font-bold text-white md:text-7xl">
                World Cup Hub
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-[#e4ebe7] md:text-xl">
                Explore the glorious history of the World Cup and team information.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a href="#teams" className="button-primary">
                  Team Info
                </a>
                <a
                  href="#history"
                  className="button-secondary border-white/15 bg-black/12 text-white hover:bg-white/10"
                >
                  Historical Results
                </a>
                <a
                  href="#2026"
                  className="button-secondary border-white/15 bg-black/12 text-white hover:bg-white/10"
                >
                  2026 World Cup
                </a>
              </div>
            </div>

            <div className="grid gap-3 md:self-center">
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[1.6rem] border border-white/12 bg-[linear-gradient(180deg,rgba(9,14,12,0.68),rgba(9,14,12,0.38))] p-4 shadow-[0_18px_40px_rgba(0,0,0,0.18)] backdrop-blur-[5px]"
                >
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#88c79f]">
                    {stat.label}
                  </p>
                  <p className="mt-3 text-3xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-1 text-sm text-[#aeb9b3]">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sticky top-4 z-30 mt-8">
          <div className="flex justify-center px-2">
            <div className="flex max-w-full items-center overflow-x-auto rounded-full border border-white/10 bg-[#0b1310]/78 px-2 py-2 shadow-[0_18px_40px_rgba(0,0,0,0.18)] backdrop-blur-xl">
              <div className="flex min-w-max gap-1.5 md:gap-2">
                <a
                  href="#teams"
                  className="rounded-full border border-[#54b87e]/24 bg-[#112019]/92 px-4 py-2 text-sm font-medium text-white transition-all hover:border-[#54b87e]/40 hover:bg-[#14241d]"
                >
                  Team Info
                </a>
                <a
                  href="#history"
                  className="rounded-full px-4 py-2 text-sm font-medium text-[#95a49c] transition-colors hover:bg-white/[0.04] hover:text-white"
                >
                  Historical Results
                </a>
                <a
                  href="#2026"
                  className="rounded-full px-4 py-2 text-sm font-medium text-[#95a49c] transition-colors hover:bg-white/[0.04] hover:text-white"
                >
                  2026 World Cup
                </a>
                <a
                  href="#facts"
                  className="rounded-full px-4 py-2 text-sm font-medium text-[#95a49c] transition-colors hover:bg-white/[0.04] hover:text-white"
                >
                  Fun Facts
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="teams" className="section-shell">
          <div className="mb-10 text-center">
            <div className="eyebrow">Team Information</div>
            <h2 className="mt-5 text-4xl font-bold text-white">
              Team overview, background, tactical style, and player roster
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {teams.slice(0, 9).map((team) => (
              <article
                key={team.id}
                className="soft-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#54b87e]/25"
              >
                <div className="mb-4 flex items-center gap-4">
                  <FlagImage countryCode={team.flag} countryName={team.name} size="small" />
                  <div>
                    <h3 className="text-xl font-semibold text-white">{team.name}</h3>
                    <p className="text-xs text-[#8c9992]">FIFA Ranking: {team.fifaRanking}</p>
                  </div>
                </div>
                <p className="text-sm leading-7 text-[#9ca8a1]">{team.description}</p>
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-xs text-[#84918a]">{team.worldCupTitles} World Cup titles</span>
                  <Link
                    href={`/worldcup/teams/${team.id}`}
                    className="text-sm font-medium text-[#9ce0b9] transition-colors hover:text-white"
                  >
                    View Details
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link href="/worldcup/teams" className="button-secondary">
              View All Teams
            </Link>
          </div>
        </section>

        <section id="history" className="section-shell pt-0">
          <div className="mb-10 text-center">
            <div className="eyebrow">Historical Winners</div>
            <h2 className="mt-5 text-4xl font-bold text-white">Explore the glorious history of the tournament</h2>
          </div>

          <div className="relative mx-auto max-w-6xl">
            <div className="absolute left-3 top-0 h-full w-px bg-white/10 md:left-1/2" />
            <div className="space-y-5 md:space-y-6">
              {filteredEditions.map((edition, index) => (
                <div key={edition.year} className="relative md:grid md:grid-cols-2 md:gap-8">
                  <div className={index % 2 === 0 ? 'md:pr-8' : 'md:col-start-2 md:pl-8'}>
                    <article className="soft-card ml-10 p-5 md:ml-0">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">{edition.year}</p>
                        <span className="rounded-full bg-[#173326] px-3 py-1 text-xs font-semibold text-[#9ce0b9]">
                          Champion: {edition.champion}
                        </span>
                      </div>
                      <h3 className="mt-3 text-2xl font-semibold text-white">{edition.host} World Cup</h3>
                      <p className="mt-3 text-sm leading-7 text-[#9ca8a1]">
                        {edition.teams} teams, {edition.matches} matches, {edition.goals} goals.
                      </p>
                      <p className="mt-2 text-sm leading-7 text-[#9ca8a1]">
                        Finalists: {edition.champion} and {edition.runnerUp}. Third place went to{' '}
                        {edition.thirdPlace}, with {edition.fourthPlace} finishing fourth.
                      </p>
                    </article>
                  </div>

                  <div className="absolute left-3 top-7 h-3 w-3 -translate-x-1/2 rounded-full border border-[#54b87e]/50 bg-[#54b87e] md:left-1/2" />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button onClick={() => setShowAllHistory(!showAllHistory)} className="button-secondary">
              {showAllHistory ? 'Show Less History' : 'View Complete History'}
            </button>
            <Link href="/worldcup/history" className="button-primary">
              Open History Page
            </Link>
          </div>
        </section>

        <section id="2026" className="section-shell pt-0">
          <div className="mb-10 text-center">
            <div className="eyebrow">2026 World Cup</div>
            <h2 className="mt-5 text-4xl font-bold text-white">Why 2026 matters?</h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <article className="soft-card p-7">
              <h3 className="text-2xl font-semibold text-white">Tournament Information</h3>
              <div className="mt-6 space-y-4">
                <div className="rounded-[1.45rem] border border-[#54b87e]/18 bg-[linear-gradient(135deg,rgba(84,184,126,0.16),rgba(255,255,255,0.03))] px-5 py-5 shadow-[0_18px_36px_rgba(0,0,0,0.12)]">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#9ce0b9]">Dates</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-[1.1rem] border border-white/10 bg-black/10 px-4 py-4">
                      <p className="text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-[#9ce0b9]">Starts</p>
                      <p className="mt-2 text-[1.2rem] font-semibold leading-tight text-white md:text-[1.35rem]">
                        {worldCup2026Info.startDate}
                      </p>
                    </div>
                    <div className="rounded-[1.1rem] border border-white/10 bg-black/10 px-4 py-4">
                      <p className="text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-[#9ce0b9]">Ends</p>
                      <p className="mt-2 text-[1.2rem] font-semibold leading-tight text-white md:text-[1.35rem]">
                        {worldCup2026Info.endDate}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-[1.45rem] border border-white/9 bg-[linear-gradient(135deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] px-5 py-5 shadow-[0_14px_28px_rgba(0,0,0,0.12)]">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#9ce0b9]">
                    Host Countries
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3 text-[1.08rem] font-semibold leading-snug text-white md:text-[1.16rem]">
                    {worldCup2026Info.hostCountries.map((country, index) => (
                      <div key={country} className="flex items-center gap-3">
                        {index > 0 ? <span className="text-[#5fb983]/70">/</span> : null}
                        <span>{country}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-[1.15rem] border border-white/8 bg-white/[0.03] px-4 py-4">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#88c79f]">Teams</p>
                    <p className="mt-3 text-2xl font-semibold text-white">{worldCup2026Info.teams}</p>
                    <p className="mt-1 text-xs text-[#93a098]">record high</p>
                  </div>
                  <div className="rounded-[1.15rem] border border-white/8 bg-white/[0.03] px-4 py-4">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#88c79f]">Venues</p>
                    <p className="mt-3 text-2xl font-semibold text-white">{worldCup2026Info.cities}</p>
                    <p className="mt-1 text-xs text-[#93a098]">{worldCup2026Info.stadiums} stadiums</p>
                  </div>
                  <div className="rounded-[1.15rem] border border-white/8 bg-white/[0.03] px-4 py-4">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#88c79f]">Matches</p>
                    <p className="mt-3 text-2xl font-semibold text-white">{worldCup2026Info.matches}</p>
                    <p className="mt-1 text-xs text-[#93a098]">across the tournament</p>
                  </div>
                </div>
              </div>
            </article>

            <article className="glass-panel p-7">
              <h3 className="text-2xl font-semibold text-white">Host Nations</h3>
              <div className="mt-6 grid gap-x-4 gap-y-5 sm:grid-cols-2">
                {hostNations.map((nation) => (
                  <div key={nation.code} className="px-1 py-1">
                    <div className="flex h-full flex-col justify-between gap-4">
                      <FlagImage
                        countryCode={nation.code}
                        countryName={nation.name}
                        size="medium"
                        className="rounded-[0.35rem] shadow-[0_10px_18px_rgba(0,0,0,0.14)]"
                      />
                      <div className="min-w-0">
                        <p className="text-[0.66rem] font-semibold uppercase tracking-[0.26em] text-[#88c79f]">
                          Host Nation
                        </p>
                        <h4 className="mt-2 text-lg font-semibold text-white">{nation.shortName}</h4>
                        <p className="mt-1 text-sm text-[#9aa6a0]">{nation.cities}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <h4 className="text-sm font-medium text-[#d0d8d4]">Key Information</h4>
                <ul className="mt-3 space-y-3">
                  {worldCup2026Info.keyInfo.map((info, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm leading-7 text-[#9ca8a1]">
                      <span className="pt-[0.18rem] text-[#9ce0b9]">&bull;</span>
                      <span>{renderHighlightedInfo(info)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </section>

        <section id="facts" className="section-shell pt-0">
          <div className="mb-10 text-center">
            <div className="eyebrow">Fun Facts</div>
            <h2 className="mt-5 text-4xl font-bold text-white">Did You Know?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#9ca8a1]">
              Surprising trivia from World Cup
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {worldCupFacts.map((fact) => (
              <article
                key={fact.id}
                className="soft-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#54b87e]/25"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d9b359] text-xl text-[#111714]">
                  {fact.icon}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">{fact.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#9ca8a1]">{fact.content}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell pt-0">
          <div className="glass-panel p-8 md:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <h2 className="mt-5 max-w-2xl text-4xl font-bold text-white">Ready for the 2026 World Cup?</h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-[#a1ada5]">
                  Follow our World Cup hub for the latest news, team analysis, and tournament
                  predictions.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link href="/worldcup/history" className="button-secondary">
                  Historical Results
                </Link>
                <Link href="/worldcup/teams" className="button-primary">
                  Team Info
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
