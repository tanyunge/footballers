export interface Article {
  id: number;
  title: string;
  description: string;
  content: string;
  date: string;
  image: string;
  category?: string;
  tags?: string[];
  readingTime?: string;
  featured?: boolean;
}

export interface Match {
  id: number;
  homeTeam: string;
  awayTeam: string;
  homeScore?: number;
  awayScore?: number;
  time: string;
  league: string;
  status: 'SCHEDULED' | 'LIVE' | 'FINISHED' | 'POSTPONED';
  date: string;
  timestamp?: number;
}

export interface Team {
  id: number;
  name: string;
  league: string;
  logo: string;
}

export interface League {
  id: number;
  name: string;
  teams: Team[];
}
