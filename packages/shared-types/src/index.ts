export type MatchStatus = "SCHEDULED" | "LIVE" | "FINISHED" | "POSTPONED";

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
  status: MatchStatus;
  date: string;
  timestamp?: number;
}
