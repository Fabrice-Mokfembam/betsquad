import Link from "next/link";
import type { Match } from "@/types";

interface MatchCardUpcomingProps {
  match: Match;
}

export function MatchCardUpcoming({ match }: MatchCardUpcomingProps) {
  return (
    <Link
      href={`/matches/${match.id}`}
      className="glass-card p-6 rounded-2xl group cursor-pointer hover:border-primary/40 transition-all block"
    >
      <div className="flex justify-between items-center mb-6">
        <span className="bg-white/10 text-slate-400 text-[10px] font-black px-2 py-0.5 rounded border border-white/10 uppercase tracking-widest">
          Upcoming
        </span>
        <span className="text-slate-500 text-xs font-medium uppercase tracking-widest">
          {match.league}
        </span>
      </div>
      <div className="flex items-center justify-between gap-4 mb-6">
        <span className="text-slate-100 text-sm font-bold flex-1 text-center">
          {match.homeTeam}
        </span>
        <span className="text-slate-500 text-xs font-medium">VS</span>
        <span className="text-slate-100 text-sm font-bold flex-1 text-center">
          {match.awayTeam}
        </span>
      </div>
      {match.subtitle && (
        <p className="text-center text-slate-500 text-xs mb-4">
          {match.subtitle}
        </p>
      )}
      <div className="border-t border-white/5 pt-4 flex justify-between items-center">
        <div className="flex flex-col">
          <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">
            Prize Pool
          </span>
          <span className="text-primary text-lg font-black leading-tight">
            ${match.prizePool.toLocaleString()}
          </span>
        </div>
        <span className="text-primary text-sm font-bold">Build XI →</span>
      </div>
    </Link>
  );
}
