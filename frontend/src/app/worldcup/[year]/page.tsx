import Link from 'next/link';
import { notFound } from 'next/navigation';

import KnockoutBracket from '@/components/worldcup/KnockoutBracket';
import { getWorldCupYearData, getWorldCupYearParams } from '@/data/worldcup/index';

interface WorldCupYearPageProps {
  params: {
    year: string;
  };
}

export function generateStaticParams() {
  return getWorldCupYearParams();
}

export default function WorldCupYearPage({ params }: WorldCupYearPageProps) {
  const yearData = getWorldCupYearData(params.year);

  if (!yearData) {
    notFound();
  }

  return (
    <div className="section-shell">
      <div className="container-shell">
        <section className="glass-panel p-8 md:p-10">
          <Link
            href="/worldcup"
            className="text-sm font-medium text-[#9ce0b9] transition-colors hover:text-white"
          >
            Back to World Cup Hub
          </Link>
          <h1 className="mt-6 max-w-5xl text-balance text-5xl font-bold text-white md:text-6xl">
            {yearData.year} World Cup: {yearData.champion}&apos;s route to the title
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-[#aab4ae]">
            {yearData.overview.tagline} {yearData.overview.summary}
          </p>
        </section>

        <section className="mt-8 grid gap-6 md:grid-cols-4">
          {yearData.overview.stats.map((stat) => (
            <article key={stat.label} className="soft-card p-6">
              <div className="text-sm uppercase tracking-[0.22em] text-[#9ce0b9]">{stat.label}</div>
              <div className="mt-3 text-3xl font-bold text-white">{stat.value}</div>
            </article>
          ))}
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="soft-card p-8">
            <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">
              Tournament Snapshot
            </div>
            <h2 className="mt-4 text-3xl font-semibold text-white">Host: {yearData.host}</h2>
            <p className="mt-4 text-sm leading-8 text-[#9ea9a3]">
              Champion: {yearData.champion}. Runner-up: {yearData.runnerUp}. Third place:{' '}
              {yearData.thirdPlace}. Fourth place: {yearData.fourthPlace}.
            </p>
          </article>

          <article className="glass-panel p-8">
            <div className="text-sm uppercase tracking-[0.24em] text-[#8fa79a]">
              Static Data Layer
            </div>
            <p className="mt-4 text-sm leading-8 text-[#9ea9a3]">
              This page is fully driven by local year-based JSON. It is intentionally archival and
              visual, not a live scores surface.
            </p>
          </article>
        </section>

        <section className="mt-8">
          <KnockoutBracket rounds={yearData.knockoutRounds} />
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="soft-card p-8">
            <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">Top Scorers</div>
            <div className="mt-5 space-y-4">
              {yearData.topScorers.map((entry, index) => (
                <div
                  key={entry.player}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <div>
                    <div className="text-sm uppercase tracking-[0.2em] text-[#7f8d85]">
                      #{index + 1}
                    </div>
                    <div className="mt-1 text-lg font-semibold text-white">{entry.player}</div>
                    <div className="text-sm text-[#9ea9a3]">{entry.team}</div>
                  </div>
                  <div className="text-2xl font-bold text-white">{entry.goals}</div>
                </div>
              ))}
            </div>
          </article>

          <article className="soft-card p-8">
            <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">
              Iconic Moments
            </div>
            <div className="mt-5 space-y-4">
              {yearData.iconicMoments.map((moment) => (
                <div key={moment.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs uppercase tracking-[0.22em] text-[#8fa79a]">
                    {moment.stage}
                  </div>
                  <div className="mt-2 text-lg font-semibold text-white">{moment.title}</div>
                  <p className="mt-3 text-sm leading-7 text-[#9ea9a3]">{moment.description}</p>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="mt-8">
          <article className="soft-card p-8">
            <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">
              Stadium Footprint
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {yearData.stadiums.map((stadium) => (
                <div
                  key={stadium.name}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <div className="text-lg font-semibold text-white">{stadium.name}</div>
                  <div className="mt-2 text-sm text-[#9ea9a3]">{stadium.city}</div>
                  <div className="mt-4 text-sm text-[#c2ccc7]">Capacity: {stadium.capacity}</div>
                  <p className="mt-3 text-sm leading-7 text-[#9ea9a3]">{stadium.notableMatch}</p>
                </div>
              ))}
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}
