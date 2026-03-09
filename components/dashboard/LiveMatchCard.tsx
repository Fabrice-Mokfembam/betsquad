import Link from "next/link";
import Image from "next/image";
import type { Match } from "@/types";

interface LiveMatchCardProps {
  match: Match;
  participantsLabel: string;
}

export function LiveMatchCard({ match, participantsLabel }: LiveMatchCardProps) {
  return (
    <Link
      href={`/matches/${match.id}`}
      className="glass-card p-6 rounded-2xl group cursor-pointer hover:border-primary/40 transition-all block"
    >
      <div className="flex justify-between items-center mb-6">
        <span className="bg-primary/10 text-primary text-[10px] font-black px-2 py-0.5 rounded border border-primary/20 uppercase tracking-widest animate-pulse">
          Live {match.minute ?? "—"}&apos;
        </span>
        <span className="text-slate-500 text-xs font-medium uppercase tracking-widest">
          {match.league}
        </span>
      </div>
      <div className="flex items-center justify-between gap-4 mb-8">
        <div className="flex flex-col items-center gap-3 flex-1">
          <div className="h-16 w-16 flex items-center justify-center p-2 rounded-full bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
            {match.homeTeamLogo ? (
              <Image
                src={match.homeTeamLogo}
                alt={match.homeTeam}
                width={48}
                height={48}
                className="w-full h-full object-contain"
              />
            ) : (
              <span className="text-slate-400 text-xs font-bold">
                {match.homeTeam.slice(0, 2)}
              </span>
            )}
          </div>
          <span className="text-slate-100 text-sm font-bold">
            {match.homeTeam}
          </span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="text-4xl font-black text-slate-100 tracking-tighter">
            {match.homeScore} - {match.awayScore}
          </span>
          {match.subtitle && (
            <div className="bg-primary/20 text-primary px-2 py-0.5 rounded text-[10px] font-bold">
              {match.subtitle}
            </div>
          )}
        </div>
        <div className="flex flex-col items-center gap-3 flex-1">
          <div className="h-16 w-16 flex items-center justify-center p-2 rounded-full bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
            {match.awayTeamLogo ? (
              <Image
                src={match.awayTeamLogo}
                alt={match.awayTeam}
                width={48}
                height={48}
                className="w-full h-full object-contain"
              />
            ) : (
              <span className="text-slate-400 text-xs font-bold">
                {match.awayTeam.slice(0, 2)}
              </span>
            )}
          </div>
          <span className="text-slate-100 text-sm font-bold">
            {match.awayTeam}
          </span>
        </div>
      </div>
      <div className="border-t border-white/5 pt-4 flex justify-between items-center">
        <div className="flex flex-col">
          <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">
            Prize Pool
          </span>
          <span className="text-primary text-lg font-black leading-tight">
            ${match.prizePool.toLocaleString()}
          </span>
        </div>
        <div className="flex -space-x-2">
          <div className="h-7 w-7 rounded-full border-2 border-background-dark bg-slate-800" />
          <div className="h-7 w-7 rounded-full border-2 border-background-dark bg-slate-700" />
          <div className="h-7 w-7 rounded-full border-2 border-background-dark bg-slate-600 flex items-center justify-center text-[8px] font-black">
            {participantsLabel}
          </div>
        </div>
      </div>
    </Link>
  );
}
