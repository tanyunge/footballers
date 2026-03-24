'use client';

import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';

import FlagImage from '@/components/FlagImage';
import { teams } from '@/data/worldcup';

export default function TeamDetailPage() {
  const params = useParams();
  const teamId = parseInt(params.id as string, 10);
  const team = teams.find((item) => item.id === teamId);

  if (!team) {
    notFound();
  }

  return (
    <div className="section-shell">
      <div className="container-shell">
        <section className="glass-panel p-8 md:p-10">
          <Link href="/worldcup/teams" className="text-sm font-medium text-[#9ce0b9] transition-colors hover:text-white">
            Back to all teams
          </Link>
          <div className="mt-6">
            <div className="flex flex-wrap items-center gap-4">
              <FlagImage
                countryCode={team.flag}
                countryName={team.name}
                size="medium"
                className="rounded-[0.9rem] shadow-[0_14px_28px_rgba(0,0,0,0.14)]"
              />
              <div className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#9ce0b9]">
                {team.country}
              </div>
            </div>
            <div className="mt-5">
              <h1 className="text-5xl font-bold text-white">{team.name}</h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[#aeb8b2]">{team.description}</p>
              <div className="mt-6 flex flex-wrap gap-3 text-[0.82rem] font-medium tracking-[0.01em] text-[#c7d0cb]">
                <span className="rounded-full border border-white/8 bg-white/[0.035] px-3.5 py-1.5">
                  FIFA ranking #{team.fifaRanking}
                </span>
                <span className="rounded-full border border-white/8 bg-white/[0.035] px-3.5 py-1.5">
                  {team.worldCupTitles} World Cup titles
                </span>
                <span className="rounded-full border border-white/8 bg-white/[0.035] px-3.5 py-1.5">
                  {team.country}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-6">
            <article className="soft-card p-8">
              <h2 className="text-3xl font-semibold text-white">Historical profile</h2>
              <p className="mt-4 text-sm leading-8 text-[#9fa9a3]">{team.history}</p>
            </article>

            <article className="soft-card p-8">
              <h2 className="text-3xl font-semibold text-white">Playing identity</h2>
              <p className="mt-4 text-sm leading-8 text-[#9fa9a3]">{team.style}</p>
            </article>
          </div>

          <div className="grid gap-6">
            <article className="glass-panel p-8">
              <h2 className="text-2xl font-semibold text-white">Quick notes</h2>
              <ul className="mt-5 space-y-4 text-sm leading-7 text-[#9fa9a3]">
                <li>Country: {team.country}</li>
                <li>FIFA ranking: #{team.fifaRanking}</li>
                <li>World Cup titles: {team.worldCupTitles}</li>
                <li>Player count shown: {team.players.length}</li>
              </ul>
            </article>

            <article className="soft-card p-8">
              <h2 className="text-2xl font-semibold text-white">Continue exploring</h2>
              <div className="mt-5 space-y-3">
                <Link href="/worldcup/teams" className="block text-sm font-medium text-[#9ce0b9] transition-colors hover:text-white">
                  Return to team directory
                </Link>
                <Link href="/worldcup/history" className="block text-sm font-medium text-[#9ce0b9] transition-colors hover:text-white">
                  Review tournament history
                </Link>
                <Link href="/worldcup" className="block text-sm font-medium text-[#9ce0b9] transition-colors hover:text-white">
                  Back to the World Cup hub
                </Link>
              </div>
            </article>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-3xl font-semibold text-white">Key players</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {team.players.map((player) => (
              <article key={player.id} className="soft-card overflow-hidden p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[1.12rem] font-semibold text-white">{player.name}</h3>
                    <p className="mt-0.5 text-[0.82rem] text-[#8e9e95]">{player.position}</p>
                  </div>
                  <span className="rounded-full bg-[#173326] px-2.5 py-1 text-[0.8rem] font-semibold text-[#9ce0b9]">
                    #{player.number}
                  </span>
                </div>
                <div className="mt-4 grid gap-1.5 text-[0.84rem] text-[#9ba7a0]">
                  <div>Age: {player.age}</div>
                  <div>Country: {player.country}</div>
                </div>
                <p className="mt-3 text-[0.88rem] leading-6 text-[#9ca8a1]">{player.bio}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
