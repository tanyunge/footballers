export interface WorldCupYearOverviewStat {
  label: string;
  value: string;
}

export interface WorldCupKnockoutMatch {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  winner: string;
  venue: string;
  date: string;
  notes?: string[];
}

export interface WorldCupKnockoutRound {
  name: string;
  shortName: string;
  matches: WorldCupKnockoutMatch[];
}

export interface WorldCupStadiumEntry {
  name: string;
  city: string;
  capacity: string;
  notableMatch: string;
}

export interface WorldCupTopScorerEntry {
  player: string;
  team: string;
  goals: number;
}

export interface WorldCupMomentEntry {
  title: string;
  stage: string;
  description: string;
}

export interface WorldCupYearData {
  year: number;
  host: string;
  champion: string;
  runnerUp: string;
  thirdPlace: string;
  fourthPlace: string;
  overview: {
    tagline: string;
    summary: string;
    stats: WorldCupYearOverviewStat[];
  };
  knockoutRounds: WorldCupKnockoutRound[];
  stadiums: WorldCupStadiumEntry[];
  topScorers: WorldCupTopScorerEntry[];
  iconicMoments: WorldCupMomentEntry[];
}
