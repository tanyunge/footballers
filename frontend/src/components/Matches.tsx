'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Match } from '@footballers/shared-types';

import ImageWithFallback from '@/components/ImageWithFallback';
import { getTodayMatches } from '@/lib/api';

type MatchFilter = 'ALL' | Match['status'];

interface MatchesProps {
  variant?: 'home' | 'page';
}

const popularTeams = [
  {
    id: 'real-madrid',
    name: 'Real Madrid',
    league: 'La Liga',
    country: 'Spain',
    initials: 'RM',
    accent: 'from-[#f5e6a8] to-[#c79b2c]',
    fanbase: '420M',
    image: '/covers/iloveimg-resized/footballers-news-002.jpg.jpg',
  },
  {
    id: 'manchester-city',
    name: 'Manchester City',
    league: 'Premier League',
    country: 'England',
    initials: 'MC',
    accent: 'from-[#9fd6ff] to-[#4d9de0]',
    fanbase: '180M',
    image: '/covers/iloveimg-resized/footballers-news-001.jpg.jpg',
  },
  {
    id: 'barcelona',
    name: 'Barcelona',
    league: 'La Liga',
    country: 'Spain',
    initials: 'FCB',
    accent: 'from-[#b61f44] to-[#1f4aa8]',
    fanbase: '400M',
    image: '/covers/iloveimg-resized/footballers-news-004.jpg.jpg',
  },
  {
    id: 'liverpool',
    name: 'Liverpool',
    league: 'Premier League',
    country: 'England',
    initials: 'LIV',
    accent: 'from-[#d64d5f] to-[#7f1d2d]',
    fanbase: '280M',
    image: '/covers/iloveimg-resized/footballers-news-003.jpg.jpg',
  },
  {
    id: 'bayern',
    name: 'Bayern Munich',
    league: 'Bundesliga',
    country: 'Germany',
    initials: 'FCB',
    accent: 'from-[#ef6a79] to-[#b61d3f]',
    fanbase: '190M',
    image: '/covers/iloveimg-resized/footballers-news-006.jpg.jpg',
  },
  {
    id: 'arsenal',
    name: 'Arsenal',
    league: 'Premier League',
    country: 'England',
    initials: 'ARS',
    accent: 'from-[#ef5350] to-[#8f1f2f]',
    fanbase: '170M',
    image: '/covers/iloveimg-resized/footballers-news-005.jpg.jpg',
  },
] as const;

export default function Matches({ variant = 'home' }: MatchesProps) {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [likedTeams, setLikedTeams] = useState<Record<string, boolean>>({});
  const [statusFilter, setStatusFilter] = useState<MatchFilter>('ALL');
  const [leagueFilter, setLeagueFilter] = useState<string>('ALL');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const isLoadingRef = useRef(false);

  const loadMatches = useCallback(async () => {
    if (isLoadingRef.current) return;

    isLoadingRef.current = true;
    setLoading(true);
    setError(null);

    try {
      const data = await getTodayMatches();
      setMatches(data);
      setLastUpdated(new Date());
    } catch (err) {
      setError('Failed to load matches from the API.');
      console.error('Error loading matches:', err);
    } finally {
      setLoading(false);
      isLoadingRef.current = false;
    }
  }, []);

  useEffect(() => {
    if (variant !== 'page') {
      setLoading(false);
      return;
    }

    loadMatches();

    if (variant === 'page') {
      intervalRef.current = setInterval(loadMatches, 60000);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [loadMatches, variant]);

  useEffect(() => {
    if (variant !== 'home') return;

    try {
      const savedLikes = localStorage.getItem('footballers-liked-teams');
      if (savedLikes) {
        setLikedTeams(JSON.parse(savedLikes) as Record<string, boolean>);
      }
    } catch (storageError) {
      console.error('Error reading liked teams:', storageError);
    }
  }, [variant]);

  const toggleTeamLike = useCallback((teamId: string) => {
    setLikedTeams((current) => {
      const next = { ...current, [teamId]: !current[teamId] };

      try {
        localStorage.setItem('footballers-liked-teams', JSON.stringify(next));
      } catch (storageError) {
        console.error('Error saving liked teams:', storageError);
      }

      return next;
    });
  }, []);

  const leagues = useMemo(
    () => ['ALL', ...Array.from(new Set(matches.map((match) => match.league)))],
    [matches]
  );

  const summary = useMemo(
    () => ({
      total: matches.length,
      live: matches.filter((match) => match.status === 'LIVE').length,
      scheduled: matches.filter((match) => match.status === 'SCHEDULED').length,
      finished: matches.filter((match) => match.status === 'FINISHED').length,
    }),
    [matches]
  );

  const filteredMatches = useMemo(
    () =>
      matches.filter((match) => {
        const matchesStatus = statusFilter === 'ALL' || match.status === statusFilter;
        const matchesLeague = leagueFilter === 'ALL' || match.league === leagueFilter;
        return matchesStatus && matchesLeague;
      }),
    [leagueFilter, matches, statusFilter]
  );

  const groupedMatches = useMemo(() => {
    const groups = new Map<string, Match[]>();

    for (const match of filteredMatches) {
      const current = groups.get(match.league) ?? [];
      current.push(match);
      groups.set(match.league, current);
    }

    return Array.from(groups.entries());
  }, [filteredMatches]);

  const getStatusColor = (status: Match['status']) => {
    switch (status) {
      case 'LIVE':
        return 'bg-[#ca3f4f] text-white';
      case 'FINISHED':
        return 'bg-[#173326] text-[#9ce0b9]';
      case 'SCHEDULED':
        return 'bg-[#16243a] text-[#8bb4f8]';
      case 'POSTPONED':
        return 'bg-[#3d3118] text-[#f0d180]';
      default:
        return 'bg-white/10 text-white';
    }
  };

  const getStatusText = (status: Match['status']) => {
    switch (status) {
      case 'LIVE':
        return 'Live now';
      case 'FINISHED':
        return 'Full time';
      case 'SCHEDULED':
        return 'Scheduled';
      case 'POSTPONED':
        return 'Postponed';
      default:
        return 'TBA';
    }
  };

  const statusOptions: Array<{ label: string; value: MatchFilter }> = [
    { label: 'All', value: 'ALL' },
    { label: 'Live', value: 'LIVE' },
    { label: 'Scheduled', value: 'SCHEDULED' },
    { label: 'Finished', value: 'FINISHED' },
  ];

  if (variant === 'home') {
    return (
      <section id="matches" className="section-shell">
        <div className="container-shell">
          <div className="glass-panel overflow-hidden p-6 md:p-8">
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="eyebrow">Fan Favourites</div>
                <h2 className="mt-5 text-4xl font-bold text-white">
                  Back the clubs people follow most closely
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-[#99a59d]">
                  Turn this homepage block into a simple interaction layer. Readers can tap the
                  teams they love most, and the section feels warmer than a static scoreboard that
                  cannot truly update live. The fan figures below are presented as broad reference
                  numbers for each club&apos;s global following.
                </p>
              </div>

              <Link href="/matches" className="button-secondary">
                Open match page
              </Link>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {popularTeams.map((team) => {
                const liked = Boolean(likedTeams[team.id]);

                return (
                  <article
                    key={team.id}
                    className="soft-card relative overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#54b87e]/25"
                  >
                    <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${team.accent}`} />
                    <ImageWithFallback
                      src={team.image}
                      alt={`${team.name} football imagery`}
                      className="mb-5 h-40 rounded-[1.3rem]"
                      fallbackSeed={team.id}
                      fallbackSize="900/600"
                    />

                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${team.accent} text-sm font-bold uppercase tracking-[0.16em] text-[#07110c]`}
                        >
                          {team.initials}
                        </div>

                        <div>
                          <div className="text-xs uppercase tracking-[0.22em] text-[#9ce0b9]">
                            {team.league}
                          </div>
                          <h3 className="mt-2 text-2xl font-semibold text-white">{team.name}</h3>
                          <p className="mt-1 text-sm text-[#92a098]">{team.country}</p>
                        </div>
                      </div>

                      <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-[#9fb0a7]">
                        Popular
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-white/8 pt-5">
                      <div>
                        <div className="text-xs uppercase tracking-[0.22em] text-[#7f8d85]">
                          Global fanbase
                        </div>
                        <div className="mt-2 text-2xl font-bold text-white">{team.fanbase}</div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleTeamLike(team.id)}
                        className={`rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                          liked
                            ? 'bg-[#54b87e] text-[#07110c] hover:bg-[#6ad48f]'
                            : 'border border-white/10 bg-white/5 text-white hover:border-[#54b87e]/30 hover:bg-white/10'
                        }`}
                      >
                        {liked ? 'Liked' : 'Like this team'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="matches" className="section-shell">
      <div className="container-shell">
        <div className="glass-panel overflow-hidden p-6 md:p-8">
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="eyebrow">Scores & Fixtures</div>
                <h2 className="mt-5 text-4xl font-bold text-white">
                  {variant === 'page' ? 'Scan the fixture window by status and league' : "Today's football snapshot"}
                </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#99a59d]">
                {variant === 'page'
                  ? 'A clear read of which competitions are active, which matches are live, and where the day stands at a glance.'
                  : 'Use this section as a quick read on the current fixture picture. It is a stable snapshot layer, not a minute-by-minute live scores promise.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {variant === 'page' ? (
                <button onClick={loadMatches} disabled={loading} className="button-secondary">
                  {loading ? 'Refreshing...' : 'Refresh fixtures'}
                </button>
              ) : (
                <Link href="/matches" className="button-secondary">
                  View full schedule
                </Link>
              )}
              {variant === 'page' && lastUpdated && (
                <span className="text-sm text-[#809086]">
                  Updated {lastUpdated.toLocaleTimeString()}
                </span>
              )}
            </div>
          </div>

          {variant === 'page' && !loading ? (
            <div className="mb-8 grid gap-4 md:grid-cols-4">
              <div className="soft-card p-5">
                <div className="text-xs uppercase tracking-[0.22em] text-[#9ce0b9]">Fixtures</div>
                <div className="mt-3 text-3xl font-bold text-white">{summary.total}</div>
              </div>
              <div className="soft-card p-5">
                <div className="text-xs uppercase tracking-[0.22em] text-[#9ce0b9]">Live</div>
                <div className="mt-3 text-3xl font-bold text-white">{summary.live}</div>
              </div>
              <div className="soft-card p-5">
                <div className="text-xs uppercase tracking-[0.22em] text-[#9ce0b9]">Scheduled</div>
                <div className="mt-3 text-3xl font-bold text-white">{summary.scheduled}</div>
              </div>
              <div className="soft-card p-5">
                <div className="text-xs uppercase tracking-[0.22em] text-[#9ce0b9]">Finished</div>
                <div className="mt-3 text-3xl font-bold text-white">{summary.finished}</div>
              </div>
            </div>
          ) : null}

          {variant === 'page' && !loading ? (
            <div className="mb-8 flex flex-col gap-4">
              <div className="flex flex-wrap gap-3">
                {statusOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setStatusFilter(option.value)}
                    className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.22em] transition-colors ${
                      statusFilter === option.value
                        ? 'bg-[#153025] text-[#9ce0b9]'
                        : 'border border-white/10 bg-white/5 text-[#9fb0a7] hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                {leagues.map((league) => (
                  <button
                    key={league}
                    type="button"
                    onClick={() => setLeagueFilter(league)}
                    className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.22em] transition-colors ${
                      leagueFilter === league
                        ? 'bg-[#16243a] text-[#8bb4f8]'
                        : 'border border-white/10 bg-white/5 text-[#9fb0a7] hover:text-white'
                    }`}
                  >
                    {league === 'ALL' ? 'All leagues' : league}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {error && (
            <div className="mb-8 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">
              {error}
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="soft-card animate-pulse p-6">
                  <div className="mb-4 h-4 w-28 rounded bg-white/10" />
                  <div className="mb-5 h-12 rounded-2xl bg-white/10" />
                  <div className="h-4 w-20 rounded bg-white/10" />
                </div>
              ))}
            </div>
          ) : filteredMatches.length === 0 ? (
            <div className="soft-card p-10 text-center">
              <div className="text-5xl font-bold text-[#54b87e]">0</div>
              <h3 className="mt-4 text-2xl font-semibold text-white">No matches fit this view</h3>
              <p className="mt-3 text-sm text-[#93a198]">Try a broader status or league filter.</p>
            </div>
          ) : variant === 'page' ? (
            <div className="space-y-8">
              {groupedMatches.map(([league, leagueMatches]) => (
                <div key={league}>
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-xs uppercase tracking-[0.22em] text-[#9ce0b9]">Competition</div>
                      <h3 className="mt-2 text-2xl font-semibold text-white">{league}</h3>
                    </div>
                    <div className="text-sm text-[#8b9891]">{leagueMatches.length} matches</div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                    {leagueMatches.map((match) => (
                      <article
                        key={match.id}
                        className="soft-card relative overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#54b87e]/25"
                      >
                        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#54b87e] via-[#78d39d] to-transparent" />

                        <div className="mb-6 flex items-center justify-between gap-3">
                          <div className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9ce0b9]">
                            {match.date}
                          </div>
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(match.status)}`}>
                            {getStatusText(match.status)}
                          </span>
                        </div>

                        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
                          <div className="text-right">
                            <div className="text-sm text-[#75837a]">Home</div>
                            <div className="mt-1 text-lg font-semibold text-white">{match.homeTeam}</div>
                          </div>

                          <div className="rounded-[1.2rem] border border-white/8 bg-white/5 px-4 py-3 text-center">
                            {match.homeScore !== undefined && match.awayScore !== undefined ? (
                              <div className="min-w-[88px] text-2xl font-bold text-white">
                                {match.homeScore} <span className="text-[#5b6a61]">:</span> {match.awayScore}
                              </div>
                            ) : (
                              <div className="min-w-[88px] text-sm font-medium text-[#9aa69f]">{match.time}</div>
                            )}
                          </div>

                          <div className="text-left">
                            <div className="text-sm text-[#75837a]">Away</div>
                            <div className="mt-1 text-lg font-semibold text-white">{match.awayTeam}</div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {matches.map((match) => (
                <article
                  key={match.id}
                  className="soft-card relative overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#54b87e]/25"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#54b87e] via-[#78d39d] to-transparent" />

                  <div className="mb-6 flex items-center justify-between gap-3">
                    <div className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9ce0b9]">
                      {match.league}
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(match.status)}`}>
                      {getStatusText(match.status)}
                    </span>
                  </div>

                  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
                    <div className="text-right">
                      <div className="text-sm text-[#75837a]">Home</div>
                      <div className="mt-1 text-lg font-semibold text-white">{match.homeTeam}</div>
                    </div>

                    <div className="rounded-[1.2rem] border border-white/8 bg-white/5 px-4 py-3 text-center">
                      {match.homeScore !== undefined && match.awayScore !== undefined ? (
                        <div className="min-w-[88px] text-2xl font-bold text-white">
                          {match.homeScore} <span className="text-[#5b6a61]">:</span> {match.awayScore}
                        </div>
                      ) : (
                        <div className="min-w-[88px] text-sm font-medium text-[#9aa69f]">{match.time}</div>
                      )}
                    </div>

                    <div className="text-left">
                      <div className="text-sm text-[#75837a]">Away</div>
                      <div className="mt-1 text-lg font-semibold text-white">{match.awayTeam}</div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/8 pt-5 text-sm text-[#7d8a82]">
                    <span>{match.date}</span>
                    <span>Snapshot view</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
