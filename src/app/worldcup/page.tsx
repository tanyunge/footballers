'use client';

import { useState } from 'react';
import { teams, worldCupEditions, worldCupFacts, worldCup2026Info } from '@/data/worldcup';
import Link from 'next/link';
import FlagImage from '@/components/FlagImage';

export default function WorldCupPage() {
  const [showAllHistory, setShowAllHistory] = useState(false);
  
  const filteredEditions = showAllHistory 
    ? worldCupEditions 
    : worldCupEditions.filter(edition => edition.year >= 2006 && edition.year <= 2022);
  
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <section className="relative h-[70vh] bg-gradient-to-b from-football-dark-green to-football-green overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <div className="mb-6">
            <span className="inline-block bg-yellow-500 text-football-black font-bold px-4 py-2 rounded-full text-sm uppercase tracking-wider">
              2026 FIFA World Cup™
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            World Cup Hub
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mb-8">
            Explore the glorious history of the World Cup, team information, and the latest updates on the 2026 US-Canada-Mexico World Cup
          </p>
          <div className="flex flex-wrap gap-4">
            <a 
              href="#teams" 
              className="bg-white text-football-green hover:bg-gray-100 px-6 py-3 rounded-full font-medium transition-colors duration-200"
            >
              Team Info
            </a>
            <a 
              href="#history" 
              className="bg-transparent border border-white text-white hover:bg-white hover:text-football-green px-6 py-3 rounded-full font-medium transition-colors duration-200"
            >
              Historical Results
            </a>
            <a 
              href="#2026" 
              className="bg-transparent border border-white text-white hover:bg-white hover:text-football-green px-6 py-3 rounded-full font-medium transition-colors duration-200"
            >
              2026 World Cup
            </a>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="bg-football-black sticky top-0 z-30 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center overflow-x-auto">
            <div className="flex space-x-1 md:space-x-4 py-4">
              <a 
                href="#teams" 
                className="px-4 py-2 text-sm font-medium text-white border-b-2 border-football-green"
              >
                Team Info
              </a>
              <a 
                href="#history" 
                className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white"
              >
                Historical Results
              </a>
              <a 
                href="#2026" 
                className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white"
              >
                2026 World Cup
              </a>
              <a 
                href="#facts" 
                className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white"
              >
                Fun Facts
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Teams Section */}
      <section id="teams" className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Team Information</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Learn detailed information about each participating team, including team overview, historical background, tactical style, and player roster
            </p>
          </div>

          {/* Teams Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teams.slice(0, 9).map((team) => (
              <div key={team.id} className="bg-football-black border border-gray-800 p-6 hover:border-football-green transition-all duration-300">
                <div className="flex items-center mb-4">
                  <FlagImage 
                    countryCode={team.flag} 
                    countryName={team.name}
                    size="small"
                    className="mr-4"
                  />
                  <h3 className="text-xl font-bold text-white">{team.name}</h3>
                </div>
                <p className="text-gray-400 mb-4">
                  {team.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500">FIFA Ranking: {team.fifaRanking}</span>
                  <Link 
                    href={`/worldcup/teams/${team.id}`} 
                    className="text-football-green hover:text-football-light-green text-sm font-medium"
                  >
                    View Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link 
              href="/worldcup/teams" 
              className="inline-flex items-center text-football-green hover:text-football-light-green font-medium"
            >
              View All Teams
              <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section id="history" className="py-16 bg-football-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Historical Results</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Review past World Cup champions and host countries, and explore the glorious history of the tournament
            </p>
          </div>

          {/* History Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 h-full w-0.5 bg-gray-800 transform md:translate-x-[-0.5px]"></div>

            {/* Timeline Items */}
            <div className="space-y-12">
              {filteredEditions.map((edition, index) => (
                <div key={edition.year} className="relative flex flex-col md:flex-row items-center">
                  {index % 2 === 0 ? (
                    <>
                      <div className="md:w-1/2 md:pr-12 md:text-right mb-6 md:mb-0">
                        <div className="bg-gray-900 border border-gray-800 p-6 rounded-lg">
                          <h3 className="text-xl font-bold text-white mb-2">{edition.year} {edition.host} World Cup</h3>
                          <p className="text-gray-400 mb-4">{edition.teams} teams, {edition.matches} matches, {edition.goals} goals</p>
                          <div className="flex md:justify-end items-center space-x-3">
                            <span className="text-sm text-gray-500">Champion</span>
                            <span className="text-sm font-medium text-white">{edition.champion}</span>
                          </div>
                        </div>
                      </div>
                      <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-football-green rounded-full transform -translate-x-1/2 md:translate-x-[-2px]"></div>
                      <div className="md:w-1/2 md:pl-12"></div>
                    </>
                  ) : (
                    <>
                      <div className="md:w-1/2 md:pr-12"></div>
                      <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-football-green rounded-full transform -translate-x-1/2 md:translate-x-[-2px]"></div>
                      <div className="md:w-1/2 md:pl-12 mb-6 md:mb-0">
                        <div className="bg-gray-900 border border-gray-800 p-6 rounded-lg">
                          <h3 className="text-xl font-bold text-white mb-2">{edition.year} {edition.host} World Cup</h3>
                          <p className="text-gray-400 mb-4">{edition.teams} teams, {edition.matches} matches, {edition.goals} goals</p>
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

          <div className="text-center mt-12">
            <button 
              onClick={() => setShowAllHistory(!showAllHistory)}
              className="inline-flex items-center text-football-green hover:text-football-light-green font-medium transition-colors duration-200"
            >
              {showAllHistory ? 'Show Less History' : 'View Complete History'}
              <svg className={`ml-2 h-4 w-4 transition-transform duration-200 ${showAllHistory ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* 2026 World Cup Section */}
      <section id="2026" className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">2026 US-Canada-Mexico World Cup</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Learn about the 2026 World Cup co-hosted by the United States, Canada, and Mexico
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-football-black border border-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-white mb-4">Tournament Information</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-football-green rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-white text-xs">1</span>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Dates</span>
                    <p className="text-white">{worldCup2026Info.startDate} - {worldCup2026Info.endDate}</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-football-green rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-white text-xs">2</span>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Host Countries</span>
                    <p className="text-white">{worldCup2026Info.hostCountries.join(', ')}</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-football-green rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-white text-xs">3</span>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Participating Teams</span>
                    <p className="text-white">{worldCup2026Info.teams} teams (record high)</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-football-green rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-white text-xs">4</span>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Venues</span>
                    <p className="text-white">{worldCup2026Info.cities} cities, {worldCup2026Info.stadiums} stadiums</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-football-green rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-white text-xs">5</span>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Matches</span>
                    <p className="text-white">{worldCup2026Info.matches} matches</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-football-black border border-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-white mb-4">Host Nations</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">🇺🇸</span>
                  <div>
                    <p className="text-white font-medium">USA</p>
                    <p className="text-gray-400 text-xs">11 cities</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-lg">🇨🇦</span>
                  <div>
                    <p className="text-white font-medium">Canada</p>
                    <p className="text-gray-400 text-xs">3 cities</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-lg">🇲🇽</span>
                  <div>
                    <p className="text-white font-medium">Mexico</p>
                    <p className="text-gray-400 text-xs">3 cities</p>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <h4 className="text-sm font-medium text-gray-300 mb-2">Key Information</h4>
                <ul className="space-y-2">
                  {worldCup2026Info.keyInfo.map((info, index) => (
                    <li key={index} className="text-gray-400 text-sm flex items-start">
                      <span className="mr-2">•</span>
                      {info}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facts Section */}
      <section id="facts" className="py-16 bg-football-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">World Cup Fun Facts</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Explore fascinating facts about World Cup history, rules, and trivia
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {worldCupFacts.map((fact) => (
              <div key={fact.id} className="bg-gray-900 border border-gray-800 p-6 rounded-lg hover:border-football-green transition-all duration-300">
                <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center mb-4">
                  <span className="text-football-black text-xl">{fact.icon}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{fact.title}</h3>
                <p className="text-gray-400">
                  {fact.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-football-dark-green to-football-green">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready for the 2026 World Cup?</h2>
          <p className="text-white text-lg mb-8 max-w-2xl mx-auto">
            Follow our World Cup hub for the latest news, team analysis, and tournament predictions
          </p>
          <a 
            href="#" 
            className="bg-white text-football-green hover:bg-gray-100 px-8 py-3 rounded-full font-medium transition-colors duration-200 inline-flex items-center"
          >
            <span className="mr-2">📱</span>
            Subscribe to World Cup Updates
          </a>
        </div>
      </section>
    </div>
  );
}
