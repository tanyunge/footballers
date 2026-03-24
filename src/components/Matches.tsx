'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Match } from '@/types';
import { fetchMatches } from '@/data/matches';

export default function Matches() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const isLoadingRef = useRef(false);

  // Function to load matches
  const loadMatches = useCallback(async () => {
    // Only load if not already loading
    if (isLoadingRef.current) return;
    
    isLoadingRef.current = true;
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchMatches();
      setMatches(data);
      setLastUpdated(new Date());
    } catch (err) {
      setError('Failed to load matches. Please try again later.');
      console.error('Error loading matches:', err);
    } finally {
      setLoading(false);
      isLoadingRef.current = false;
    }
  }, []);

  // Load matches on component mount
  useEffect(() => {
    loadMatches();
    
    // Set up automatic refresh every 60 seconds
    intervalRef.current = setInterval(loadMatches, 60000);
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [loadMatches]);

  // Get status badge color based on match status
  const getStatusColor = (status: Match['status']) => {
    switch (status) {
      case 'LIVE':
        return 'bg-red-600';
      case 'FINISHED':
        return 'bg-green-600';
      case 'SCHEDULED':
        return 'bg-blue-600';
      case 'POSTPONED':
        return 'bg-yellow-600';
      default:
        return 'bg-gray-600';
    }
  };

  // Get status text
  const getStatusText = (status: Match['status']) => {
    switch (status) {
      case 'LIVE':
        return 'LIVE';
      case 'FINISHED':
        return 'FT';
      case 'SCHEDULED':
        return 'SCHEDULED';
      case 'POSTPONED':
        return 'POSTPONED';
      default:
        return 'TBA';
    }
  };

  return (
    <section id="matches" className="py-16 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div className="flex items-center mb-4 md:mb-0">
            <div className="w-12 h-12 bg-football-green rounded-full flex items-center justify-center mr-4">
              <span className="text-white text-xl">⚽</span>
            </div>
            <h2 className="text-3xl font-bold text-white border-l-4 border-football-green pl-4">
              Today's Matches
            </h2>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={loadMatches}
              disabled={loading}
              className="flex items-center bg-football-green hover:bg-football-light-green text-white px-4 py-2 rounded-md transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Refreshing...
                </>
              ) : (
                <>
                  <svg className="-ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Refresh
                </>
              )}
            </button>
            {lastUpdated && (
              <span className="text-gray-400 text-sm">
                Last updated: {lastUpdated.toLocaleTimeString()}
              </span>
            )}
          </div>
        </div>

        {error && (
          <div className="bg-red-900/30 border border-red-800 rounded-md p-4 mb-8 text-red-400">
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="bg-football-black border border-gray-800 p-6 animate-pulse">
                <div className="h-4 bg-gray-700 rounded mb-3 w-1/2"></div>
                <div className="flex justify-between items-center mb-4">
                  <div className="text-right flex-1">
                    <div className="h-4 bg-gray-700 rounded mb-2"></div>
                  </div>
                  <div className="text-center px-4">
                    <div className="h-8 bg-gray-700 rounded-full w-16"></div>
                  </div>
                  <div className="text-left flex-1">
                    <div className="h-4 bg-gray-700 rounded mb-2"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : matches.length === 0 ? (
          <div className="bg-football-black border border-gray-800 rounded-md p-8 text-center">
            <div className="text-4xl mb-4">⚽</div>
            <h3 className="text-xl font-semibold text-white mb-2">No matches today</h3>
            <p className="text-gray-400">Check back tomorrow for upcoming matches</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matches.map((match) => (
              <div key={match.id} className="bg-football-black border border-gray-800 p-6 hover:border-football-green transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex justify-between items-center mb-3">
                  <div className="text-xs text-football-green font-medium uppercase tracking-wider">
                    {match.league}
                  </div>
                  <span className={`text-xs text-white font-bold px-2 py-1 rounded ${getStatusColor(match.status)}`}>
                    {getStatusText(match.status)}
                  </span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <div className="text-right flex-1">
                    <div className="text-white font-medium mb-1">{match.homeTeam}</div>
                    {match.status === 'FINISHED' && (
                      <div className="text-gray-400 text-sm">{match.homeScore}</div>
                    )}
                  </div>
                  <div className="text-center px-4">
                    {match.status === 'LIVE' && match.homeScore !== undefined && match.awayScore !== undefined ? (
                      <div className="text-2xl font-bold text-white bg-football-green/20 px-4 py-1 rounded-full">
                        {match.homeScore} - {match.awayScore}
                      </div>
                    ) : match.status === 'FINISHED' && match.homeScore !== undefined && match.awayScore !== undefined ? (
                      <div className="text-2xl font-bold text-white bg-gray-800 px-4 py-1 rounded-full">
                        {match.homeScore} - {match.awayScore}
                      </div>
                    ) : (
                      <div className="text-gray-400 text-sm bg-gray-800 px-3 py-1 rounded-full">
                        {match.time}
                      </div>
                    )}
                  </div>
                  <div className="text-left flex-1">
                    <div className="text-white font-medium mb-1">{match.awayTeam}</div>
                    {match.status === 'FINISHED' && (
                      <div className="text-gray-400 text-sm">{match.awayScore}</div>
                    )}
                  </div>
                </div>
                <div className="text-xs text-gray-500">
                  {match.date}
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="text-gray-500 text-sm mt-6 text-center">
          Scores may be delayed. Please refer to official sources.
        </p>
      </div>
    </section>
  );
}
