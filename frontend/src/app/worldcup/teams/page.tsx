import Link from 'next/link';

import FlagImage from '@/components/FlagImage';
import { teams } from '@/data/worldcup';

export default function TeamsListPage() {
  const topRankedTeams = [...teams].sort((a, b) => a.fifaRanking - b.fifaRanking).slice(0, 6);

  return (
    <div className="section-shell">
      <div className="container-shell">
        <section className="glass-panel p-8 md:p-10">
          <Link href="/worldcup" className="text-sm font-medium text-[#9ce0b9] transition-colors hover:text-white">
            Back to World Cup Hub
          </Link>
          <h1 className="mt-6 max-w-4xl text-balance text-5xl font-bold text-white md:text-6xl">Team profiles</h1>
        </section>

        <section className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="glass-panel p-8">
            <div className="text-sm uppercase tracking-[0.28em] text-[#8fa79a]">Quick count</div>
            <div className="mt-4 text-4xl font-bold text-white">{teams.length}</div>
            <p className="mt-3 text-sm leading-7 text-[#9da9a2]">team entries currently included in the hub.</p>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-3xl font-semibold text-white">Top-ranked teams in the current reference set</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {topRankedTeams.map((team) => (
              <Link
                key={team.id}
                href={`/worldcup/teams/${team.id}`}
                className="soft-card overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#54b87e]/25"
              >
                <div className="flex items-center gap-4">
                  <FlagImage countryCode={team.flag} countryName={team.name} size="medium" />
                  <div>
                    <h3 className="text-xl font-semibold text-white">{team.name}</h3>
                    <p className="text-sm text-[#8e9f97]">Ranking #{team.fifaRanking}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-[#9ea9a3]">{team.description}</p>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
                  <div className="flex gap-4 text-[#a4afa8]">
                    <span>#{team.fifaRanking}</span>
                    <span>{team.worldCupTitles} titles</span>
                  </div>
                  <span className="font-medium text-[#9ce0b9]">Open profile</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {teams.map((team) => (
            <Link
              key={team.id}
              href={`/worldcup/teams/${team.id}`}
              className="soft-card overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#54b87e]/25"
            >
              <div className="flex items-center gap-4">
                <FlagImage countryCode={team.flag} countryName={team.name} size="medium" />
                <div>
                  <h2 className="text-xl font-bold text-white">{team.name}</h2>
                  <p className="text-sm text-[#8d9c94]">{team.country}</p>
                </div>
              </div>

              <p className="mt-4 line-clamp-3 text-sm leading-7 text-[#9da9a2]">{team.description}</p>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
                <div className="flex gap-4 text-[#a4afa8]">
                  <span>#{team.fifaRanking}</span>
                  <span>{team.worldCupTitles} titles</span>
                </div>
                <span className="font-medium text-[#9ce0b9]">Open profile</span>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}
