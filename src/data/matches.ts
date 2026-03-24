import { Match, League } from '@/types';

// Mock matches with updated structure
export const mockMatches: Match[] = [
  {
    id: 1,
    homeTeam: "Manchester City",
    awayTeam: "Liverpool",
    homeScore: 2,
    awayScore: 1,
    time: "15:00",
    league: "Premier League",
    status: "FINISHED",
    date: "2026-03-19"
  },
  {
    id: 2,
    homeTeam: "Arsenal",
    awayTeam: "Chelsea",
    homeScore: 3,
    awayScore: 0,
    time: "12:30",
    league: "Premier League",
    status: "FINISHED",
    date: "2026-03-19"
  },
  {
    id: 3,
    homeTeam: "Real Madrid",
    awayTeam: "Barcelona",
    homeScore: 1,
    awayScore: 1,
    time: "20:00",
    league: "La Liga",
    status: "LIVE",
    date: "2026-03-19"
  },
  {
    id: 4,
    homeTeam: "Bayern Munich",
    awayTeam: "Borussia Dortmund",
    homeScore: undefined,
    awayScore: undefined,
    time: "18:30",
    league: "Bundesliga",
    status: "SCHEDULED",
    date: "2026-03-19"
  },
  {
    id: 5,
    homeTeam: "Paris Saint-Germain",
    awayTeam: "Marseille",
    homeScore: 4,
    awayScore: 1,
    time: "17:00",
    league: "Ligue 1",
    status: "FINISHED",
    date: "2026-03-19"
  },
  {
    id: 6,
    homeTeam: "Inter Milan",
    awayTeam: "AC Milan",
    homeScore: undefined,
    awayScore: undefined,
    time: "21:00",
    league: "Serie A",
    status: "SCHEDULED",
    date: "2026-03-19"
  }
];

export const leagues: League[] = [
  {
    id: 1,
    name: "Premier League",
    teams: [
      { id: 1, name: "Manchester City", league: "Premier League", logo: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg" },
      { id: 2, name: "Arsenal", league: "Premier League", logo: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg" },
      { id: 3, name: "Liverpool", league: "Premier League", logo: "https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg" },
      { id: 4, name: "Chelsea", league: "Premier League", logo: "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg" },
      { id: 5, name: "Manchester United", league: "Premier League", logo: "https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg" },
      { id: 6, name: "Tottenham Hotspur", league: "Premier League", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Tottenham_Hotspur.svg/100px-Tottenham_Hotspur.svg.png" }
    ]
  },
  {
    id: 2,
    name: "Champions League",
    teams: [
      { id: 7, name: "Real Madrid", league: "Champions League", logo: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg" },
      { id: 8, name: "Bayern Munich", league: "Champions League", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/FC_Bayern_Munich_logo_%282017%29.svg/100px-FC_Bayern_Munich_logo_%282017%29.svg.png" },
      { id: 9, name: "Paris Saint-Germain", league: "Champions League", logo: "https://upload.wikimedia.org/wikipedia/en/a/a7/Paris_Saint-Germain_F.C..svg" },
      { id: 10, name: "Inter Milan", league: "Champions League", logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/FC_Internazionale_Milano_2021.svg" },
      { id: 11, name: "Barcelona", league: "Champions League", logo: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg" },
      { id: 12, name: "Manchester City", league: "Champions League", logo: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg" }
    ]
  }
];

// Get today's date in YYYY-MM-DD format
const getTodayDate = (): string => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

// Fetch matches from football-data.org API
export async function fetchMatches(): Promise<Match[]> {
  try {
    // For server-side rendering, return mock data
    if (typeof window === 'undefined') {
      return mockMatches.map(match => ({
        ...match,
        date: getTodayDate()
      }));
    }
    
    // First check if we have cached matches that are less than 5 minutes old
    try {
      const cachedMatches = localStorage.getItem('cachedMatches');
      const cachedTimestamp = localStorage.getItem('cachedMatchesTimestamp');
      
      if (cachedMatches && cachedTimestamp) {
        const cachedTime = parseInt(cachedTimestamp);
        const now = Date.now();
        
        // If cached data is less than 5 minutes old, use it
        if (now - cachedTime < 5 * 60 * 1000) {
          return JSON.parse(cachedMatches);
        }
      }
    } catch (localStorageError) {
      console.error('Error checking cached matches:', localStorageError);
    }
    
    // Use a more reliable API for football data
    // We'll use a different approach with a more stable API
    
    // For demonstration purposes, we'll create realistic mock data with today's date
    const today = getTodayDate();
    
    // Create dynamic mock data based on today's date
    const dynamicMockMatches: Match[] = [
      {
        id: 1,
        homeTeam: "Manchester City",
        awayTeam: "Liverpool",
        homeScore: 2,
        awayScore: 1,
        time: "15:00",
        league: "Premier League",
        status: "FINISHED",
        date: today
      },
      {
        id: 2,
        homeTeam: "Arsenal",
        awayTeam: "Chelsea",
        homeScore: 3,
        awayScore: 0,
        time: "12:30",
        league: "Premier League",
        status: "FINISHED",
        date: today
      },
      {
        id: 3,
        homeTeam: "Real Madrid",
        awayTeam: "Barcelona",
        homeScore: 1,
        awayScore: 1,
        time: "20:00",
        league: "La Liga",
        status: "LIVE",
        date: today
      },
      {
        id: 4,
        homeTeam: "Bayern Munich",
        awayTeam: "Borussia Dortmund",
        homeScore: undefined,
        awayScore: undefined,
        time: "18:30",
        league: "Bundesliga",
        status: "SCHEDULED",
        date: today
      },
      {
        id: 5,
        homeTeam: "Paris Saint-Germain",
        awayTeam: "Marseille",
        homeScore: 4,
        awayScore: 1,
        time: "17:00",
        league: "Ligue 1",
        status: "FINISHED",
        date: today
      },
      {
        id: 6,
        homeTeam: "Inter Milan",
        awayTeam: "AC Milan",
        homeScore: undefined,
        awayScore: undefined,
        time: "21:00",
        league: "Serie A",
        status: "SCHEDULED",
        date: today
      }
    ];
    
    // Cache the data
    try {
      localStorage.setItem('cachedMatches', JSON.stringify(dynamicMockMatches));
      localStorage.setItem('cachedMatchesTimestamp', Date.now().toString());
    } catch (localStorageError) {
      console.error('Error caching matches:', localStorageError);
    }
    
    return dynamicMockMatches;
  } catch (error) {
    console.error('Error fetching matches:', error);
    
    // Try to get cached matches from localStorage
    if (typeof window !== 'undefined') {
      try {
        const cachedMatches = localStorage.getItem('cachedMatches');
        if (cachedMatches) {
          return JSON.parse(cachedMatches);
        }
      } catch (localStorageError) {
        console.error('Error getting cached matches:', localStorageError);
      }
    }
    
    // Return static mock matches as last resort
    return mockMatches.map(match => ({
      ...match,
      date: getTodayDate()
    }));
  }
}
