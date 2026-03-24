'use client';

import { teams } from '@/data/worldcup';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import FlagImage from '@/components/FlagImage';

export default function TeamDetailPage() {
  const params = useParams();
  const teamId = parseInt(params.id as string);
  const team = teams.find(t => t.id === teamId);

  if (!team) {
    notFound();
  }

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
          <div className="flex flex-col md:flex-row items-center gap-8">
            <FlagImage 
              countryCode={team.flag} 
              countryName={team.name}
              size="large"
              className="mr-8"
            />
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">{team.name}</h1>
              <div className="flex items-center gap-4 text-gray-200">
                <span>FIFA Ranking: #{team.fifaRanking}</span>
                <span>|</span>
                <span>World Cup Titles: {team.worldCupTitles}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Overview */}
      <section className="py-12 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <div className="bg-football-black border border-gray-800 p-6 rounded-lg">
                <h2 className="text-2xl font-bold text-white mb-4">Team Overview</h2>
                <p className="text-gray-400 leading-relaxed">{team.description}</p>
              </div>

              {/* History */}
              <div className="bg-football-black border border-gray-800 p-6 rounded-lg">
                <h2 className="text-2xl font-bold text-white mb-4">History</h2>
                <p className="text-gray-400 leading-relaxed">{team.history}</p>
              </div>

              {/* Playing Style */}
              <div className="bg-football-black border border-gray-800 p-6 rounded-lg">
                <h2 className="text-2xl font-bold text-white mb-4">Playing Style</h2>
                <p className="text-gray-400 leading-relaxed">{team.style}</p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="bg-football-black border border-gray-800 p-6 rounded-lg">
                <h3 className="text-lg font-bold text-white mb-4">Quick Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-400">FIFA Ranking</span>
                    <span className="text-white font-medium">#{team.fifaRanking}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">World Cup Titles</span>
                    <span className="text-white font-medium">{team.worldCupTitles}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Country</span>
                    <span className="text-white font-medium">{team.country}</span>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="bg-football-black border border-gray-800 p-6 rounded-lg">
                <h3 className="text-lg font-bold text-white mb-4">Navigation</h3>
                <div className="space-y-2">
                  <Link 
                    href="/worldcup/teams"
                    className="block text-football-green hover:text-football-light-green transition-colors"
                  >
                    View All Teams →
                  </Link>
                  <Link 
                    href="/worldcup"
                    className="block text-football-green hover:text-football-light-green transition-colors"
                  >
                    Back to World Cup Hub →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Players Section */}
      <section className="py-12 bg-football-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8">Key Players</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.players.map((player) => (
              <div key={player.id} className="bg-gray-900 border border-gray-800 p-6 rounded-lg hover:border-football-green transition-all duration-300">
                <div className="flex items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-2xl font-bold text-football-green">#{player.number}</span>
                      <h3 className="text-lg font-bold text-white">{player.name}</h3>
                    </div>
                    <p className="text-sm text-gray-400 mb-2">{player.position}</p>
                    <p className="text-xs text-gray-500">Age: {player.age}</p>
                  </div>
                </div>
                <p className="text-gray-400 text-sm mt-4">{player.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
