import { teams } from '@/data/worldcup';
import Link from 'next/link';
import FlagImage from '@/components/FlagImage';

export default function TeamsListPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">All Teams</h1>
          <p className="text-xl text-gray-200 max-w-3xl">
            Explore all participating teams in the World Cup. Click on any team to view detailed information about their history, players, and achievements.
          </p>
        </div>
      </section>

      {/* Teams Grid */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teams.map((team) => (
              <Link 
                key={team.id} 
                href={`/worldcup/teams/${team.id}`}
                className="bg-football-black border border-gray-800 p-6 rounded-lg hover:border-football-green transition-all duration-300 group"
              >
                <div className="flex items-center mb-4">
                  <FlagImage 
                    countryCode={team.flag} 
                    countryName={team.name}
                    size="medium"
                    className="mr-4"
                  />
                  <div>
                    <h2 className="text-xl font-bold text-white group-hover:text-football-green transition-colors">
                      {team.name}
                    </h2>
                    <p className="text-sm text-gray-400">{team.country}</p>
                  </div>
                </div>
                
                <p className="text-gray-400 mb-4 line-clamp-2">
                  {team.description}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                  <div className="flex gap-4 text-sm">
                    <div>
                      <span className="text-gray-500 block">FIFA Ranking</span>
                      <span className="text-white font-medium">#{team.fifaRanking}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 block">World Cup Titles</span>
                      <span className="text-white font-medium">{team.worldCupTitles}</span>
                    </div>
                  </div>
                  <span className="text-football-green group-hover:translate-x-1 transition-transform">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-football-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Want to Learn More?</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Explore the complete history of the World Cup, fascinating facts, and information about the upcoming 2026 tournament.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href="/worldcup"
              className="bg-football-green hover:bg-football-light-green text-white px-8 py-3 rounded-full font-medium transition-colors duration-200"
            >
              Back to World Cup Hub
            </Link>
            <Link 
              href="/worldcup#history"
              className="bg-transparent border border-football-green text-football-green hover:bg-football-green hover:text-white px-8 py-3 rounded-full font-medium transition-colors duration-200"
            >
              View Historical Results
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
