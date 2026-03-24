import { worldCupEditions } from '@/data/worldcup';
import Link from 'next/link';

export default function WorldCupHistoryPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <section className="relative py-16 bg-gradient-to-b from-football-dark-green to-football-green">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-6">
            <Link 
              href="/worldcup" 
              className="text-white hover:text-gray-200 flex items-center text-sm"
            >
              <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to World Cup Hub
            </Link>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">World Cup History</h1>
          <p className="text-xl text-gray-200 max-w-3xl">
            Explore the complete history of the FIFA World Cup, from the inaugural tournament in 1930 to the present day. Discover champions, hosts, and memorable moments.
          </p>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 h-full w-0.5 bg-gray-800 transform md:translate-x-[-0.5px]"></div>

            {/* Timeline Items */}
            <div className="space-y-12">
              {worldCupEditions.map((edition, index) => (
                <div key={edition.year} className="relative flex flex-col md:flex-row items-center">
                  {index % 2 === 0 ? (
                    <>
                      <div className="md:w-1/2 md:pr-12 md:text-right mb-6 md:mb-0">
                        <div className="bg-football-black border border-gray-800 p-6 rounded-lg hover:border-football-green transition-all duration-300">
                          <div className="text-3xl font-bold text-football-green mb-2">{edition.year}</div>
                          <h3 className="text-xl font-bold text-white mb-2">{edition.host} World Cup</h3>
                          <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                            <div>
                              <span className="text-gray-500 block">Teams</span>
                              <span className="text-white">{edition.teams}</span>
                            </div>
                            <div>
                              <span className="text-gray-500 block">Matches</span>
                              <span className="text-white">{edition.matches}</span>
                            </div>
                            <div>
                              <span className="text-gray-500 block">Goals</span>
                              <span className="text-white">{edition.goals}</span>
                            </div>
                          </div>
                          <div className="border-t border-gray-800 pt-4">
                            <div className="flex md:justify-end items-center gap-4">
                              <div className="text-right">
                                <span className="text-gray-500 text-sm block">Champion</span>
                                <span className="text-white font-bold text-lg">{edition.champion}</span>
                              </div>
                              <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                                <span className="text-2xl">🏆</span>
                              </div>
                            </div>
                          </div>
                          <div className="mt-4 pt-4 border-t border-gray-800 text-sm">
                            <div className="flex md:justify-end gap-4 text-gray-400">
                              <span>Runner-up: {edition.runnerUp}</span>
                              <span>|</span>
                              <span>Third: {edition.thirdPlace}</span>
                            </div>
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
                        <div className="bg-football-black border border-gray-800 p-6 rounded-lg hover:border-football-green transition-all duration-300">
                          <div className="text-3xl font-bold text-football-green mb-2">{edition.year}</div>
                          <h3 className="text-xl font-bold text-white mb-2">{edition.host} World Cup</h3>
                          <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                            <div>
                              <span className="text-gray-500 block">Teams</span>
                              <span className="text-white">{edition.teams}</span>
                            </div>
                            <div>
                              <span className="text-gray-500 block">Matches</span>
                              <span className="text-white">{edition.matches}</span>
                            </div>
                            <div>
                              <span className="text-gray-500 block">Goals</span>
                              <span className="text-white">{edition.goals}</span>
                            </div>
                          </div>
                          <div className="border-t border-gray-800 pt-4">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                                <span className="text-2xl">🏆</span>
                              </div>
                              <div>
                                <span className="text-gray-500 text-sm block">Champion</span>
                                <span className="text-white font-bold text-lg">{edition.champion}</span>
                              </div>
                            </div>
                          </div>
                          <div className="mt-4 pt-4 border-t border-gray-800 text-sm">
                            <div className="flex gap-4 text-gray-400">
                              <span>Runner-up: {edition.runnerUp}</span>
                              <span>|</span>
                              <span>Third: {edition.thirdPlace}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-football-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Tournament Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-900 border border-gray-800 p-6 rounded-lg text-center">
              <div className="text-4xl font-bold text-football-green mb-2">
                {worldCupEditions.reduce((sum, e) => sum + e.teams, 0)}
              </div>
              <div className="text-gray-400">Total Teams Participated</div>
            </div>
            <div className="bg-gray-900 border border-gray-800 p-6 rounded-lg text-center">
              <div className="text-4xl font-bold text-football-green mb-2">
                {worldCupEditions.reduce((sum, e) => sum + e.matches, 0)}
              </div>
              <div className="text-gray-400">Total Matches Played</div>
            </div>
            <div className="bg-gray-900 border border-gray-800 p-6 rounded-lg text-center">
              <div className="text-4xl font-bold text-football-green mb-2">
                {worldCupEditions.reduce((sum, e) => sum + e.goals, 0)}
              </div>
              <div className="text-gray-400">Total Goals Scored</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-football-dark-green to-football-green">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Explore More</h2>
          <p className="text-gray-200 mb-8 max-w-2xl mx-auto">
            Discover team profiles, player information, and details about the upcoming 2026 World Cup.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href="/worldcup/teams"
              className="bg-white text-football-green hover:bg-gray-100 px-8 py-3 rounded-full font-medium transition-colors duration-200"
            >
              View All Teams
            </Link>
            <Link 
              href="/worldcup#2026"
              className="bg-transparent border border-white text-white hover:bg-white hover:text-football-green px-8 py-3 rounded-full font-medium transition-colors duration-200"
            >
              2026 World Cup
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
