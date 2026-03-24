'use client';

import { useMemo, useState } from 'react';

import type { WorldCupKnockoutMatch, WorldCupKnockoutRound } from '@/data/worldcup/types';

interface KnockoutBracketProps {
  rounds: WorldCupKnockoutRound[];
}

export default function KnockoutBracket({ rounds }: KnockoutBracketProps) {
  const [activeMatchId, setActiveMatchId] = useState<string | null>(null);

  const activeMatch = useMemo<WorldCupKnockoutMatch | null>(() => {
    for (const round of rounds) {
      const match = round.matches.find((item) => item.id === activeMatchId);
      if (match) {
        return match;
      }
    }
    return null;
  }, [activeMatchId, rounds]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-sm uppercase tracking-[0.26em] text-[#9ce0b9]">Knockout Bracket</div>
          <h2 className="mt-3 text-3xl font-semibold text-white">
            The tournament path from round of 16 to the final
          </h2>
        </div>
        <div className="max-w-xl text-sm leading-7 text-[#9aa69f]">
          Hover or focus a match on desktop to inspect the scoreline and match context. On smaller
          screens, the same data stays readable as stacked cards.
        </div>
      </div>

      <div className="hidden gap-6 xl:grid xl:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="overflow-x-auto pb-2">
          <div className="grid min-w-[980px] grid-cols-4 gap-5">
            {rounds.map((round) => (
              <section key={round.name} className="space-y-4">
                <div className="rounded-full border border-[#54b87e]/20 bg-[#0f1b16] px-4 py-2 text-center text-xs font-semibold uppercase tracking-[0.22em] text-[#9ce0b9]">
                  {round.name}
                </div>

                <div className="space-y-4">
                  {round.matches.map((match) => {
                    const isActive = activeMatchId === match.id;

                    return (
                      <button
                        key={match.id}
                        type="button"
                        onMouseEnter={() => setActiveMatchId(match.id)}
                        onMouseLeave={() =>
                          setActiveMatchId((current) => (current === match.id ? null : current))
                        }
                        onFocus={() => setActiveMatchId(match.id)}
                        onBlur={() =>
                          setActiveMatchId((current) => (current === match.id ? null : current))
                        }
                        className={`w-full rounded-[1.35rem] border p-4 text-left transition-all duration-300 ${
                          isActive
                            ? 'border-[#54b87e]/40 bg-[#112019] shadow-[0_16px_40px_rgba(0,0,0,0.24)]'
                            : 'border-white/10 bg-[#0b1210] hover:border-[#54b87e]/20 hover:bg-[#0f1714]'
                        }`}
                      >
                        <div className="mb-4 text-xs uppercase tracking-[0.22em] text-[#7f8d85]">
                          {round.shortName} - {match.date}
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-3">
                            <span
                              className={`text-sm ${
                                match.winner === match.homeTeam
                                  ? 'font-semibold text-white'
                                  : 'text-[#a0aba5]'
                              }`}
                            >
                              {match.homeTeam}
                            </span>
                            <span className="text-lg font-bold text-white">{match.homeScore}</span>
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <span
                              className={`text-sm ${
                                match.winner === match.awayTeam
                                  ? 'font-semibold text-white'
                                  : 'text-[#a0aba5]'
                              }`}
                            >
                              {match.awayTeam}
                            </span>
                            <span className="text-lg font-bold text-white">{match.awayScore}</span>
                          </div>
                        </div>

                        <div className="mt-4 border-t border-white/8 pt-3 text-xs uppercase tracking-[0.2em] text-[#8ca097]">
                          Winner: {match.winner}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>

        <aside className="soft-card p-6">
          {activeMatch ? (
            <>
              <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">Match Detail</div>
              <h3 className="mt-4 text-2xl font-semibold text-white">
                {activeMatch.homeTeam} {activeMatch.homeScore}-{activeMatch.awayScore}{' '}
                {activeMatch.awayTeam}
              </h3>
              <div className="mt-4 space-y-2 text-sm text-[#a2ada7]">
                <div>Venue: {activeMatch.venue}</div>
                <div>Date: {activeMatch.date}</div>
                <div>Winner: {activeMatch.winner}</div>
              </div>
              {activeMatch.notes?.length ? (
                <div className="mt-5 space-y-3">
                  {activeMatch.notes.map((note) => (
                    <div
                      key={note}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-7 text-[#c2ccc7]"
                    >
                      {note}
                    </div>
                  ))}
                </div>
              ) : null}
            </>
          ) : (
            <>
              <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">Match Detail</div>
              <p className="mt-4 text-sm leading-7 text-[#9aa69f]">
                Move over a match card to inspect the result, venue, and the note that gives the
                fixture more tournament meaning.
              </p>
            </>
          )}
        </aside>
      </div>

      <div className="grid gap-4 xl:hidden">
        {rounds.map((round) => (
          <section key={`${round.name}-mobile`} className="soft-card p-5">
            <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">{round.name}</div>
            <div className="mt-4 space-y-3">
              {round.matches.map((match) => (
                <div
                  key={`${match.id}-mobile`}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <div className="flex items-center justify-between gap-3 text-sm text-white">
                    <span>{match.homeTeam}</span>
                    <span className="font-semibold">
                      {match.homeScore}-{match.awayScore}
                    </span>
                    <span>{match.awayTeam}</span>
                  </div>
                  <div className="mt-3 text-sm text-[#9aa69f]">
                    {match.venue} - {match.date}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
