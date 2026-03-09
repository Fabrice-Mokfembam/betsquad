// Core domain types for Betsquad

export interface Match {
  id: string;
  league: string;
  leagueSlug: string;
  homeTeam: string;
  awayTeam: string;
  homeTeamLogo?: string;
  awayTeamLogo?: string;
  homeScore: number;
  awayScore: number;
  minute?: number;
  status: "live" | "upcoming" | "finished";
  subtitle?: string;
  prizePool: number;
  participants: number;
}

export interface Player {
  id: string;
  name: string;
  team: string;
  position: string;
  estRating: number;
  image?: string;
}

export interface Challenge {
  id: string;
  name: string;
  description: string;
  entryFee: number;
  prizePool: number;
  startsIn: string;
  participants: number;
  maxParticipants: number;
}

export interface User {
  id: string;
  displayName: string;
  footballIQ: number;
  balance: number;
  avatar?: string;
  rank?: "bronze" | "silver" | "gold" | "elite" | "legend";
}

export interface Contest {
  id: string;
  matchId: string;
  matchLabel: string; // e.g. "R. Madrid vs Man City"
  league?: string;
  status: "live" | "upcoming" | "completed";
  entryFee: number;
  prizePool: number;
  participants: number;
  myRank?: number;
  myRating?: number;
  kickoff?: string; // e.g. "Sat 15:00"
}

export interface League {
  id: string;
  name: string;
  type: "private" | "global";
  participants: number;
  maxParticipants?: number;
  entryFee?: number;
  prizePool?: number;
  inviteCode?: string;
  startsIn?: string;
}
