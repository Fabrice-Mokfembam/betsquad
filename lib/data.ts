import type { Match, Player, Challenge, Contest, League } from "@/types";

const REAL_MADRID_LOGO =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuC0iK8vF2CTya4x_rG4pU6BQqNbsduVN8UNQb00BLUyOAcF3fYxGMNlXVewjYGnS6Lq0EQ40PA0FZLTPtKOr99aOluSieakbrQiI1ALgaFXwfo6wkDgZJGM6rro_OxA5c0QQbJppdbIChY1p6vIIJCRP2hIAKKEtrNQL69gibWuSqIa2M--ufxJS0RnpvEUIOh5DsHU7uuWkm2UFTbwCpFmZpB5PwZ02ob1QgT6T9qw4f7OZz3OTtqcXcYgayKmawpAxc7IhPwcD0w";
const MAN_CITY_LOGO =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAqXSR9M8JuijMljQALxGYr_hdv6UAF1Kud09WxfDfKuClBJWDO0go8Z3vNESQABAGLYJfiGFufL1hw9R2HIIjFiUDm6XXG7gmEfb0lWKz4IYnO7f07zQLiWCnIqIFcq7L3XBWKwBJaNW84wf3ow7_kX3rVQ3APSJqL2LnxkPcRHdBUza3SgEPd91T6A8-gRwk8WXAlFXw2MNfQKaGddDaiV-I3ASIQyRu61X_IRsyNKuA7Ggc-raCbPhH5pVbgs754ANNTLbdn9vc";
const BAYERN_LOGO =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDRJ8xQ9-rcdxANw3a_dmHiqt2iUwnRaH5_lNpZ62RuymycVbPYugc8aDec2U5w9fr6_GYBk1WekGMuQEDhgTsTmf6tOFnQmzNAxcqWafCW1T3KI7KRC4Q8rX5stDUVDccORLKrl68ne0ikO61G3IQBVFgQZ20QNAu5v3uoLYUjBZGnQQT2ORP5vUS_FPxGg8GyYifGzBtZ7xWr8jASxfrUYJbblwJxlknLO0PWJlb4iZp1KXSAtz2v4C7DEXqPrOXmfXYKRlmuBvo";
const DORTMUND_LOGO =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDVE0IYIbZ2-p4Twco1W88_mahhKyAPHINOS0hXslD5pWyl0j358Asz-Q_ipVtZ_7kXGIAU83UueuCflYXCxed0CAgosjb7wg8uZoKpKcdqD9ZWWMHa59scsmn3VQBKsZ4bnvUo3O_2G5_HbdjljFDWn-caKVHinpScdKaXEnwaiFp4-ASsAAPuaxEcwYH60KgGGQ5ENpLldouP1qA-Z1aepj9IOHgkCulCzSZzVBzvOiimmYX08RJp-WnOX1jANAp2YqDpklIRaGc";
const LIVERPOOL_LOGO =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDfsjTPkuWURVxYXIky6nR-q4QyZFEJtsdED-aVEL58vBAwgKPi8WurQVI42AJK-M_hG9YklI_L0BHrxrfhdq7kYcSvt4ka9FkKYAZ58HHEramqhCXILUd660YtUS9W1cGw0QrMKIOHS3rraHezKAvZ2GWLnqOyM5OnK-qiViRKLZ6MloFOruXPdPSmLHXskPC_pHkfVw0IW7wZdsLM1xW9ijyw4WLn9jwexJ9UfcaSJ3Gn8wwKDh5pjetPGuMQCoCL_ZK0ThjuDPQ";
const ARSENAL_LOGO =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAigjpSRqZULr6fCFvCbRP6SHg5BEmB-rYlTtta567DF_gz5uZl36x7J9bgB1TMjbqGr-L0UP_d5R5mR-i4W4jIJEuI_kg4fq-Pa4gF7Kiph5R7rBa0ACvn6aF5-doCVG1lnJRa-V48jKr983mNj694ikZ2Z0pLXdPMpSdveftYn7E45lF5rjP0vYp0xr3vBWVkqQkQF27KgHkmxP9JhtH38X8A6zwnYyegJ07m14vZ_XrUbrLtA61D1yAfUsckuopfhaU35UZwItg";

const KDB_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAIkLESu5ssgztTPvHSNDcHlvq1yQ1WKwqBhd3Gl3cB74vTHeYDVZdbdi884YAP0LkDqFTYJJqd9XoipX571W2C8CskNLWV0xGRUlfh3pSelengkeI7UKl-rzILkUK1fgEZxwYR7bQcB_JWhM0EsxBvbyY8dEGGyoEXQ8VtOvKBDKwhimceeK30a1EvnXM-1OG-LwdYouDv0vunUNUy2tqDQm_cS6JvUR3SbbF1ww2zOK3U64hI1Ge0zFI1mFKl9dQepxnYEscno1c";
const BELLINGHAM_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBJfvnUhoAitUJ25mQd-FaU1abtmMONZxbI7kj28knviW7l1Q8it0N1E2NSKHNtkBB0On47QXgoUWSunY29Dj4xPo9pAMzMiL8vNv5KmvONPmC0-xX-QoWF4wTOviX6gPDs7zebSlWI4NTeneVNOHK_di7jU2HSWuA1yK23jCZ7PGEf2sr23meHK-nbWE1fH5fukTooyL3R6uPOhp-IGgpTgdIdR5H04tQpIShyy4ZTyi8pYGKMXtdVOjmb7vkFjV34LanlhlkbnEk";

export const mockMatches: Match[] = [
  {
    id: "1",
    league: "Champions League",
    leagueSlug: "ucl",
    homeTeam: "R. Madrid",
    awayTeam: "Man City",
    homeTeamLogo: REAL_MADRID_LOGO,
    awayTeamLogo: MAN_CITY_LOGO,
    homeScore: 2,
    awayScore: 1,
    minute: 65,
    status: "live",
    subtitle: "UCL Quarters",
    prizePool: 15000,
    participants: 4000,
  },
  {
    id: "2",
    league: "Bundesliga",
    leagueSlug: "bundesliga",
    homeTeam: "Bayern",
    awayTeam: "Dortmund",
    homeTeamLogo: BAYERN_LOGO,
    awayTeamLogo: DORTMUND_LOGO,
    homeScore: 0,
    awayScore: 0,
    minute: 12,
    status: "live",
    subtitle: "Der Klassiker",
    prizePool: 8250,
    participants: 2000,
  },
  {
    id: "3",
    league: "Premier League",
    leagueSlug: "premier-league",
    homeTeam: "Liverpool",
    awayTeam: "Arsenal",
    homeTeamLogo: LIVERPOOL_LOGO,
    awayTeamLogo: ARSENAL_LOGO,
    homeScore: 1,
    awayScore: 1,
    minute: 89,
    status: "live",
    subtitle: "Game Week 32",
    prizePool: 22500,
    participants: 12000,
  },
];

export const mockTopPerformers: Player[] = [
  {
    id: "1",
    name: "Kevin De Bruyne",
    team: "Man City",
    position: "MID",
    estRating: 94.2,
    image: KDB_IMAGE,
  },
  {
    id: "2",
    name: "Jude Bellingham",
    team: "R. Madrid",
    position: "MID",
    estRating: 91.8,
    image: BELLINGHAM_IMAGE,
  },
];

export const mockUpcomingChallenge: Challenge = {
  id: "1",
  name: "Weekend Warriors League",
  description:
    "Join the Weekend Warriors League. Entry fee $50. Prize Pool $10,000.",
  entryFee: 50,
  prizePool: 10000,
  startsIn: "1d 04h 22m",
  participants: 1248,
  maxParticipants: 2000,
};

// Upcoming matches (no score yet)
export const mockUpcomingMatches: Match[] = [
  {
    id: "4",
    league: "La Liga",
    leagueSlug: "la-liga",
    homeTeam: "Barcelona",
    awayTeam: "Atlético",
    homeScore: 0,
    awayScore: 0,
    status: "upcoming",
    subtitle: "Matchday 28",
    prizePool: 5000,
    participants: 890,
  },
  {
    id: "5",
    league: "Serie A",
    leagueSlug: "serie-a",
    homeTeam: "Inter",
    awayTeam: "Juventus",
    homeScore: 0,
    awayScore: 0,
    status: "upcoming",
    subtitle: "Derby d'Italia",
    prizePool: 12000,
    participants: 2100,
  },
];

export const mockContests: Contest[] = [
  {
    id: "c1",
    matchId: "1",
    matchLabel: "R. Madrid vs Man City",
    league: "Champions League",
    status: "live",
    entryFee: 5,
    prizePool: 15000,
    participants: 4000,
    myRank: 42,
    myRating: 7.8,
  },
  {
    id: "c2",
    matchId: "3",
    matchLabel: "Liverpool vs Arsenal",
    league: "Premier League",
    status: "upcoming",
    entryFee: 10,
    prizePool: 22500,
    participants: 12000,
    kickoff: "Sat 18:30",
  },
  {
    id: "c3",
    matchId: "2",
    matchLabel: "Bayern vs Dortmund",
    league: "Bundesliga",
    status: "completed",
    entryFee: 5,
    prizePool: 8250,
    participants: 2000,
    myRank: 3,
    myRating: 8.2,
  },
];

export const mockLeagues: League[] = [
  {
    id: "l1",
    name: "Office League",
    type: "private",
    participants: 12,
    maxParticipants: 20,
    inviteCode: "BET-OFF-2025",
    entryFee: 20,
    prizePool: 240,
  },
  {
    id: "l2",
    name: "Weekend Warriors",
    type: "global",
    participants: 1248,
    maxParticipants: 2000,
    entryFee: 50,
    prizePool: 10000,
    startsIn: "1d 04h",
  },
];
