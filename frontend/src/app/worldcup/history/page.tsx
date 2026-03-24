import Link from 'next/link';

import { worldCupEditions } from '@/data/worldcup';

export default function WorldCupHistoryPage() {
  const totalTeams = worldCupEditions.reduce((sum, edition) => sum + edition.teams, 0);
  const totalMatches = worldCupEditions.reduce((sum, edition) => sum + edition.matches, 0);
  const totalGoals = worldCupEditions.reduce((sum, edition) => sum + edition.goals, 0);

  return (
    <div className="section-shell">
      <div className="container-shell">
        <section className="glass-panel p-8 md:p-10">
          <Link href="/worldcup" className="text-sm font-medium text-[#9ce0b9] transition-colors hover:text-white">
            Back to World Cup Hub
          </Link>
          <h1 className="mt-6 whitespace-nowrap text-[clamp(1.7rem,4.2vw,3.75rem)] font-bold leading-tight text-white">
            Across the full life of the World Cup
          </h1>
        </section>

        <section className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="soft-card p-8 text-center">
            <div className="text-4xl font-bold text-white">{totalTeams}</div>
            <div className="mt-2 text-sm uppercase tracking-[0.22em] text-[#89a497]">team entries</div>
          </div>
          <div className="soft-card p-8 text-center">
            <div className="text-4xl font-bold text-white">{totalMatches}</div>
            <div className="mt-2 text-sm uppercase tracking-[0.22em] text-[#89a497]">matches played</div>
          </div>
          <div className="soft-card p-8 text-center">
            <div className="text-4xl font-bold text-white">{totalGoals}</div>
            <div className="mt-2 text-sm uppercase tracking-[0.22em] text-[#89a497]">goals scored</div>
          </div>
        </section>

        <section className="mt-10">
          <div className="relative">
            <div className="absolute bottom-0 left-7 top-0 w-px bg-gradient-to-b from-[#9ce0b9]/10 via-[#9ce0b9]/70 to-[#9ce0b9]/10 lg:left-[9.5rem]" />

            <div className="space-y-8">
              {worldCupEditions.map((edition) => (
                <article
                  key={edition.year}
                  className="relative grid gap-5 pl-16 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-8 lg:pl-0"
                >
                  <div className="relative lg:pr-6">
                    <div className="absolute left-[-2.7rem] top-4 flex h-6 w-6 items-center justify-center rounded-full border border-[#9ce0b9]/60 bg-[#07110c] shadow-[0_0_0_8px_rgba(7,17,12,0.95)] lg:left-auto lg:right-[-0.82rem]">
                      <div className="h-2.5 w-2.5 rounded-full bg-[#9ce0b9]" />
                    </div>

                    <div className="rounded-[1.2rem] border border-[#9ce0b9]/15 bg-[#0a1310]/90 px-4 py-4 lg:sticky lg:top-24">
                      <div className="text-xs uppercase tracking-[0.32em] text-[#7fb391]">Edition</div>
                      <div className="mt-3 font-['Space_Grotesk'] text-4xl font-bold leading-none text-white">
                        {edition.year}
                      </div>
                      <div className="mt-3 text-sm text-[#97a69f]">{edition.host}</div>
                    </div>
                  </div>

                  <div className="soft-card overflow-hidden p-0">
                    <div className="border-b border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(156,224,185,0.18),transparent_42%),linear-gradient(135deg,rgba(13,20,18,0.98),rgba(9,14,12,0.92))] p-8">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <div className="text-sm uppercase tracking-[0.28em] text-[#9ce0b9]">
                            {edition.host}
                          </div>
                          <h2 className="mt-3 max-w-2xl text-3xl font-semibold text-white">
                            {edition.champion} lifted the trophy in {edition.year}
                          </h2>
                        </div>

                        <div className="rounded-full border border-[#9ce0b9]/20 bg-[#9ce0b9]/10 px-4 py-2 text-sm font-medium text-[#c8f2d8]">
                          {edition.teams} teams
                        </div>
                      </div>

                      <div className="mt-8 grid gap-4 sm:grid-cols-3">
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                          <span className="block text-sm text-[#7f8d85]">Champion</span>
                          <span className="mt-2 block text-lg font-semibold text-white">{edition.champion}</span>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                          <span className="block text-sm text-[#7f8d85]">Runner-up</span>
                          <span className="mt-2 block text-lg font-semibold text-white">{edition.runnerUp}</span>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                          <span className="block text-sm text-[#7f8d85]">Third place</span>
                          <span className="mt-2 block text-lg font-semibold text-white">{edition.thirdPlace}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-4 p-8 text-sm text-[#9da9a2] sm:grid-cols-4">
                      <div>
                        <span className="block text-[#76847c]">Teams</span>
                        <span className="mt-1 block text-white">{edition.teams}</span>
                      </div>
                      <div>
                        <span className="block text-[#76847c]">Matches</span>
                        <span className="mt-1 block text-white">{edition.matches}</span>
                      </div>
                      <div>
                        <span className="block text-[#76847c]">Goals</span>
                        <span className="mt-1 block text-white">{edition.goals}</span>
                      </div>
                      <div>
                        <span className="block text-[#76847c]">Fourth place</span>
                        <span className="mt-1 block text-white">{edition.fourthPlace}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
