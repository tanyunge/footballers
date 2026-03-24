'use client';

import { useState } from 'react';
import Link from 'next/link';

import FlagImage from '@/components/FlagImage';
import { teams, worldCup2026Info, worldCupEditions, worldCupFacts } from '@/data/worldcup';

export default function WorldCupClassicPage() {
  const [showAllHistory, setShowAllHistory] = useState(false);

  const filteredEditions = showAllHistory
    ? worldCupEditions
    : worldCupEditions.filter((edition) => edition.year >= 2006 && edition.year <= 2022);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <section className="relative h-[70vh] overflow-hidden bg-gradient-to-b from-football-dark-green to-football-green">
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <span className="inline-block rounded-full bg-yellow-500 px-4 py-2 text-sm font-bold uppercase tracking-wider text-football-black">
              2026 FIFA World Cup
            </span>
          </div>
          <h1 className="mb-6 text-5xl font-bold md:text-7xl">World Cup Hub</h1>
          <p className="mb-8 max-w-3xl text-xl text-gray-200 md:text-2xl">
            Explore the glorious history of the World Cup, team information, and the latest updates on
            the 2026 US-Canada-Mexico World Cup.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#teams"
              className="rounded-full bg-white px-6 py-3 font-medium text-football-green transition-colors duration-200 hover:bg-gray-100"
            >
              Team Info
            </a>
            <a
              href="#history"
              className="rounded-full border border-white bg-transparent px-6 py-3 font-medium text-white transition-colors duration-200 hover:bg-white hover:text-football-green"
            >
              Historical Results
            </a>
            <a
              href="#2026"
              className="rounded-full border border-white bg-transparent px-6 py-3 font-medium text-white transition-colors duration-200 hover:bg-white hover:text-football-green"
            >
              2026 World Cup
            </a>
          </div>
        </div>
      </section>

      <section className="sticky top-0 z-30 border-b border-gray-800 bg-football-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center overflow-x-auto">
            <div className="flex space-x-1 py-4 md:space-x-4">
              <a href="#teams" className="border-b-2 border-football-green px-4 py-2 text-sm font-medium text-white">
                Team Info
              </a>
              <a href="#history" className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white">
                Historical Results
              </a>
              <a href="#2026" className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white">
                2026 World Cup
              </a>
              <a href="#facts" className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white">
                Fun Facts
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="teams" className="bg-gray-900 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">Team Information</h2>
            <p className="mx-auto max-w-2xl text-gray-400">
              Learn detailed information about each participating team, including team overview,
              historical background, tactical style, and player roster.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {teams.slice(0, 9).map((team) => (
              <div
                key={team.id}
                className="border border-gray-800 bg-football-black p-6 transition-all duration-300 hover:border-football-green"
              >
                <div className="mb-4 flex items-center">
                  <FlagImage countryCode={team.flag} countryName={team.name} size="small" className="mr-4" />
                  <h3 className="text-xl font-bold text-white">{team.name}</h3>
                </div>
                <p className="mb-4 text-gray-400">{team.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">FIFA Ranking: {team.fifaRanking}</span>
                  <Link
                    href={`/worldcup/teams/${team.id}`}
                    className="text-sm font-medium text-football-green hover:text-football-light-green"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/worldcup/teams"
              className="inline-flex items-center font-medium text-football-green hover:text-football-light-green"
            >
              View All Teams
              <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section id="history" className="bg-football-black py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">Historical Results</h2>
            <p className="mx-auto max-w-2xl text-gray-400">
              Review past World Cup champions and host countries, and explore the glorious history of
              the tournament.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-0 h-full w-0.5 -translate-x-[0.5px] bg-gray-800 md:left-1/2" />
            <div className="space-y-12">
              {filteredEditions.map((edition, index) => (
                <div key={edition.year} className="relative flex flex-col items-center md:flex-row">
                  {index % 2 === 0 ? (
                    <>
                      <div className="mb-6 md:mb-0 md:w-1/2 md:pr-12 md:text-right">
                        <div className="rounded-lg border border-gray-800 bg-gray-900 p-6">
                          <h3 className="mb-2 text-xl font-bold text-white">
                            {edition.year} {edition.host} World Cup
                          </h3>
                          <p className="mb-4 text-gray-400">
                            {edition.teams} teams, {edition.matches} matches, {edition.goals} goals
                          </p>
                          <div className="flex items-center space-x-3 md:justify-end">
                            <span className="text-sm text-gray-500">Champion</span>
                            <span className="text-sm font-medium text-white">{edition.champion}</span>
                          </div>
                        </div>
                      </div>
                      <div className="absolute left-0 h-4 w-4 -translate-x-1/2 rounded-full bg-football-green md:left-1/2 md:-translate-x-[2px]" />
                      <div className="md:w-1/2 md:pl-12" />
                    </>
                  ) : (
                    <>
                      <div className="md:w-1/2 md:pr-12" />
                      <div className="absolute left-0 h-4 w-4 -translate-x-1/2 rounded-full bg-football-green md:left-1/2 md:-translate-x-[2px]" />
                      <div className="mb-6 md:mb-0 md:w-1/2 md:pl-12">
                        <div className="rounded-lg border border-gray-800 bg-gray-900 p-6">
                          <h3 className="mb-2 text-xl font-bold text-white">
                            {edition.year} {edition.host} World Cup
                          </h3>
                          <p className="mb-4 text-gray-400">
                            {edition.teams} teams, {edition.matches} matches, {edition.goals} goals
                          </p>
                          <div className="flex items-center space-x-3">
                            <span className="text-sm text-gray-500">Champion</span>
                            <span className="text-sm font-medium text-white">{edition.champion}</span>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => setShowAllHistory(!showAllHistory)}
              className="inline-flex items-center font-medium text-football-green transition-colors duration-200 hover:text-football-light-green"
            >
              {showAllHistory ? 'Show Less History' : 'View Complete History'}
              <svg
                className={`ml-2 h-4 w-4 transition-transform duration-200 ${showAllHistory ? 'rotate-180' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <section id="2026" className="bg-gray-900 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">2026 US-Canada-Mexico World Cup</h2>
            <p className="mx-auto max-w-2xl text-gray-400">
              Learn about the 2026 World Cup co-hosted by the United States, Canada, and Mexico.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-lg border border-gray-800 bg-football-black p-6">
              <h3 className="mb-4 text-xl font-bold text-white">Tournament Information</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="mr-3 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-football-green">
                    <span className="text-xs text-white">1</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-400">Dates</span>
                    <p className="text-white">
                      {worldCup2026Info.startDate} - {worldCup2026Info.endDate}
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="mr-3 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-football-green">
                    <span className="text-xs text-white">2</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-400">Host Countries</span>
                    <p className="text-white">{worldCup2026Info.hostCountries.join(', ')}</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="mr-3 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-football-green">
                    <span className="text-xs text-white">3</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-400">Participating Teams</span>
                    <p className="text-white">{worldCup2026Info.teams} teams (record high)</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="mr-3 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-football-green">
                    <span className="text-xs text-white">4</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-400">Venues</span>
                    <p className="text-white">
                      {worldCup2026Info.cities} cities, {worldCup2026Info.stadiums} stadiums
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="mr-3 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-football-green">
                    <span className="text-xs text-white">5</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-400">Matches</span>
                    <p className="text-white">{worldCup2026Info.matches} matches</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-lg border border-gray-800 bg-football-black p-6">
              <h3 className="mb-4 text-xl font-bold text-white">Host Nations</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="flex items-center space-x-2">
                  <div>
                    <p className="font-medium text-white">USA</p>
                    <p className="text-xs text-gray-400">11 cities</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div>
                    <p className="font-medium text-white">Canada</p>
                    <p className="text-xs text-gray-400">3 cities</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div>
                    <p className="font-medium text-white">Mexico</p>
                    <p className="text-xs text-gray-400">3 cities</p>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <h4 className="mb-2 text-sm font-medium text-gray-300">Key Information</h4>
                <ul className="space-y-2">
                  {worldCup2026Info.keyInfo.map((info, index) => (
                    <li key={index} className="flex items-start text-sm text-gray-400">
                      <span className="mr-2">-</span>
                      {info}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="facts" className="bg-football-black py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">World Cup Fun Facts</h2>
            <p className="mx-auto max-w-2xl text-gray-400">
              Explore fascinating facts about World Cup history, rules, and trivia.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {worldCupFacts.map((fact) => (
              <div
                key={fact.id}
                className="rounded-lg border border-gray-800 bg-gray-900 p-6 transition-all duration-300 hover:border-football-green"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-yellow-500">
                  <span className="text-xl text-football-black">{fact.icon}</span>
                </div>
                <h3 className="mb-2 text-lg font-bold text-white">{fact.title}</h3>
                <p className="text-gray-400">{fact.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-football-dark-green to-football-green py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-6 text-3xl font-bold text-white">Ready for the 2026 World Cup?</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-white">
            Follow our World Cup hub for the latest news, team analysis, and tournament predictions.
          </p>
          <a
            href="#"
            className="inline-flex items-center rounded-full bg-white px-8 py-3 font-medium text-football-green transition-colors duration-200 hover:bg-gray-100"
          >
            Subscribe to World Cup Updates
          </a>
        </div>
      </section>
    </div>
  );
}
