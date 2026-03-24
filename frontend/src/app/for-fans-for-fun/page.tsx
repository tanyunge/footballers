'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import InteractiveHub from '@/components/InteractiveHub';

type League = {
  id: string;
  name: string;
  teams: Team[];
};

type Team = {
  id: string;
  name: string;
  badge: string;
  fanBase: string;
  site: string;
};

const getClubLogoUrl = (site: string) => `https://www.google.com/s2/favicons?domain=${site}&sz=128`;

const FAN_PICKS_STORAGE_KEY = 'footballers-fan-picks';

const leagues: League[] = [
  {
    id: 'premier-league',
    name: 'Premier League',
    teams: [
      { id: 'arsenal', name: 'Arsenal', badge: 'ARS', fanBase: 'Fan base: 114M+', site: 'arsenal.com' },
      { id: 'liverpool', name: 'Liverpool', badge: 'LIV', fanBase: 'Fan base: 167M+', site: 'liverpoolfc.com' },
      { id: 'man-city', name: 'Manchester City', badge: 'MCI', fanBase: 'Fan base: 180M+', site: 'mancity.com' },
      { id: 'chelsea', name: 'Chelsea', badge: 'CHE', fanBase: 'Fan base: 153M+', site: 'chelseafc.com' },
      { id: 'tottenham', name: 'Tottenham', badge: 'TOT', fanBase: 'Fan base: 108M+', site: 'tottenhamhotspur.com' },
      { id: 'newcastle', name: 'Newcastle', badge: 'NEW', fanBase: 'Fan base: 18M+', site: 'newcastleunited.com' },
      { id: 'aston-villa', name: 'Aston Villa', badge: 'AVL', fanBase: 'Fan base: 22M+', site: 'avfc.co.uk' },
      { id: 'man-united', name: 'Manchester United', badge: 'MUN', fanBase: 'Fan base: 234M+', site: 'manutd.com' },
    ],
  },
  {
    id: 'la-liga',
    name: 'La Liga',
    teams: [
      { id: 'real-madrid', name: 'Real Madrid', badge: 'RMA', fanBase: 'Fan base: 473M+', site: 'realmadrid.com' },
      { id: 'barcelona', name: 'Barcelona', badge: 'BAR', fanBase: 'Fan base: 427M+', site: 'fcbarcelona.com' },
      { id: 'atletico', name: 'Atletico Madrid', badge: 'ATM', fanBase: 'Fan base: 80M+', site: 'atleticodemadrid.com' },
      { id: 'girona', name: 'Girona', badge: 'GIR', fanBase: 'Fan base: 8M+', site: 'gironafc.cat' },
      { id: 'athletic', name: 'Athletic Club', badge: 'ATH', fanBase: 'Fan base: 14M+', site: 'athletic-club.eus' },
      { id: 'real-sociedad', name: 'Real Sociedad', badge: 'RSO', fanBase: 'Fan base: 12M+', site: 'realsociedad.eus' },
      { id: 'sevilla', name: 'Sevilla', badge: 'SEV', fanBase: 'Fan base: 24M+', site: 'sevillafc.es' },
      { id: 'real-betis', name: 'Real Betis', badge: 'BET', fanBase: 'Fan base: 18M+', site: 'realbetisbalompie.es' },
    ],
  },
  {
    id: 'serie-a',
    name: 'Serie A',
    teams: [
      { id: 'inter', name: 'Inter', badge: 'INT', fanBase: 'Fan base: 70M+', site: 'inter.it' },
      { id: 'milan', name: 'AC Milan', badge: 'MIL', fanBase: 'Fan base: 78M+', site: 'acmilan.com' },
      { id: 'juventus', name: 'Juventus', badge: 'JUV', fanBase: 'Fan base: 175M+', site: 'juventus.com' },
      { id: 'napoli', name: 'Napoli', badge: 'NAP', fanBase: 'Fan base: 30M+', site: 'sscnapoli.it' },
      { id: 'roma', name: 'Roma', badge: 'ROM', fanBase: 'Fan base: 42M+', site: 'asroma.com' },
      { id: 'atalanta', name: 'Atalanta', badge: 'ATA', fanBase: 'Fan base: 14M+', site: 'atalanta.it' },
      { id: 'lazio', name: 'Lazio', badge: 'LAZ', fanBase: 'Fan base: 16M+', site: 'sslazio.it' },
      { id: 'bologna', name: 'Bologna', badge: 'BOL', fanBase: 'Fan base: 9M+', site: 'bolognafc.it' },
    ],
  },
  {
    id: 'bundesliga',
    name: 'Bundesliga',
    teams: [
      { id: 'bayern', name: 'Bayern Munich', badge: 'BAY', fanBase: 'Fan base: 149M+', site: 'fcbayern.com' },
      { id: 'dortmund', name: 'Borussia Dortmund', badge: 'BVB', fanBase: 'Fan base: 60M+', site: 'bvb.de' },
      { id: 'leverkusen', name: 'Bayer Leverkusen', badge: 'B04', fanBase: 'Fan base: 20M+', site: 'bayer04.de' },
      { id: 'leipzig', name: 'RB Leipzig', badge: 'RBL', fanBase: 'Fan base: 18M+', site: 'rbleipzig.com' },
      { id: 'stuttgart', name: 'Stuttgart', badge: 'VFB', fanBase: 'Fan base: 14M+', site: 'vfb.de' },
      { id: 'frankfurt', name: 'Eintracht Frankfurt', badge: 'SGE', fanBase: 'Fan base: 17M+', site: 'eintracht.de' },
      { id: 'gladbach', name: 'Monchengladbach', badge: 'BMG', fanBase: 'Fan base: 16M+', site: 'borussia.de' },
      { id: 'wolfsburg', name: 'Wolfsburg', badge: 'WOB', fanBase: 'Fan base: 12M+', site: 'vfl-wolfsburg.de' },
    ],
  },
];

const editorialReturnLinks = [
  { href: '/', label: 'Back to Home' },
];

export default function ForFansForFunPage() {
  const [activeLeague, setActiveLeague] = useState(leagues[0].id);
  const [likedTeams, setLikedTeams] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(FAN_PICKS_STORAGE_KEY);
      if (!stored) {
        return;
      }

      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        setLikedTeams(parsed);
      }
    } catch {
      // Ignore invalid local storage data and start clean.
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAN_PICKS_STORAGE_KEY, JSON.stringify(likedTeams));
    } catch {
      // Ignore storage write failures.
    }
  }, [likedTeams]);

  const league = leagues.find((item) => item.id === activeLeague) ?? leagues[0];
  const likedCount = likedTeams.length;

  const toggleTeamLike = (teamId: string) => {
    setLikedTeams((current) =>
      current.includes(teamId)
        ? current.filter((id) => id !== teamId)
        : [...current, teamId]
    );
  };

  return (
    <div className="section-shell">
      <div className="container-shell space-y-8">
        <section className="glass-panel relative overflow-hidden p-8 md:p-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(84,184,126,0.12),_transparent_28%),radial-gradient(circle_at_80%_18%,_rgba(217,179,89,0.1),_transparent_20%)]" />
          <div className="relative mx-auto max-w-fit text-center">
            <div className="eyebrow">For Fans, For Fun</div>
            <h1 className="mt-6 whitespace-nowrap text-[clamp(1.55rem,4.1vw,3.2rem)] font-bold leading-tight text-white">
              Let&apos;s chill and have some fun in footabll
            </h1>
          </div>
        </section>

        <section id="fan-picks" className="soft-card p-6 md:p-8">
          <div className="flex flex-col gap-4 border-b border-white/8 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.24em] text-[#94a79c]">Fan Picks</div>
              <h2 className="mt-3 text-3xl font-semibold text-white">Who&apos;s your favourite?</h2>
            </div>
            <div className="text-sm text-[#8d9992]">
              {likedCount === 0 ? 'No clubs liked yet.' : `You liked ${likedCount} club${likedCount > 1 ? 's' : ''}`}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {leagues.map((item) => {
              const isActive = item.id === activeLeague;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveLeague(item.id)}
                  className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.2em] transition-colors ${
                    isActive
                      ? 'border-[#54b87e]/40 bg-[#13211b] text-[#d9e4dd]'
                      : 'border-white/10 bg-white/5 text-[#8fa099] hover:border-white/20 hover:text-white'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {league.teams.map((team) => {
              const isLiked = likedTeams.includes(team.id);
              return (
                <article
                  key={team.id}
                  className={`rounded-[1.4rem] border p-5 transition-colors ${
                    isLiked
                      ? 'border-[#54b87e]/30 bg-[#12201a]'
                      : 'border-white/10 bg-[rgba(255,255,255,0.02)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-[1rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-1 shadow-[0_10px_24px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.08)]">
                      <div className="flex h-full w-full items-center justify-center rounded-[0.85rem] bg-[linear-gradient(180deg,#f8f7f2,#e9ede6)] p-1.5 shadow-[inset_0_-1px_0_rgba(0,0,0,0.06)]">
                        <Image
                          src={getClubLogoUrl(team.site)}
                          alt={`${team.name} logo`}
                          width={30}
                          height={30}
                          className="h-full w-full object-contain drop-shadow-[0_1px_1px_rgba(0,0,0,0.18)]"
                          unoptimized
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleTeamLike(team.id)}
                      aria-pressed={isLiked}
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-colors ${
                        isLiked
                          ? 'border-[#f47067]/35 bg-[#301816] text-[#ffd8d4]'
                          : 'border-white/10 bg-white/5 text-[#8ea099] hover:border-white/20 hover:text-white'
                      }`}
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        className={`h-4 w-4 transition-colors ${
                          isLiked ? 'fill-[#f47067] text-[#f47067]' : 'fill-transparent text-current'
                        }`}
                      >
                        <path
                          d="M10 17.25 8.55 15.93C4.1 11.9 1.25 9.31 1.25 6.13 1.25 3.54 3.28 1.5 5.88 1.5c1.48 0 2.91.69 3.82 1.78.91-1.09 2.34-1.78 3.82-1.78 2.6 0 4.63 2.04 4.63 4.63 0 3.18-2.85 5.77-7.3 9.81L10 17.25Z"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{isLiked ? 'Liked' : 'Like'}</span>
                    </button>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white">{team.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#8fa099]">{team.fanBase}</p>
                </article>
              );
            })}
          </div>
        </section>

        <InteractiveHub variant="embedded" />

        <section className="border-t border-white/8 pt-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            {editorialReturnLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="bubble-link text-[#9ce0b9] transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
