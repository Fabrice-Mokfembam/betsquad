import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { mockMatches, mockUpcomingMatches } from "@/lib/data";

interface MatchPageProps {
  params: Promise<{ id: string }>;
}

function participantsLabel(participants: number): string {
  if (participants >= 1000) return `+${(participants / 1000).toFixed(0)}k`;
  return `+${participants}`;
}

export default async function MatchPage({ params }: MatchPageProps) {
  const { id } = await params;
  const allMatches = [...mockMatches, ...mockUpcomingMatches];
  const match = allMatches.find((m) => m.id === id);
  if (!match) notFound();

  const isLive = match.status === "live";

  return (
    <div className="px-6 py-8 lg:px-20 max-w-3xl mx-auto w-full pb-24">
      <Link
        href="/matches"
        className="inline-flex items-center gap-2 text-slate-400 hover:text-primary text-sm font-medium mb-8"
      >
        ← Back to matches
      </Link>

      <div className="glass-card p-8 rounded-2xl mb-8">
        <div className="flex justify-between items-center mb-6">
          <span
            className={
              isLive
                ? "bg-primary/10 text-primary text-[10px] font-black px-2 py-0.5 rounded border border-primary/20 uppercase tracking-widest animate-pulse"
                : "bg-white/10 text-slate-400 text-[10px] font-black px-2 py-0.5 rounded border border-white/10 uppercase tracking-widest"
            }
          >
            {isLive ? `Live ${match.minute ?? "—"}'` : "Upcoming"}
          </span>
          <span className="text-slate-500 text-xs font-medium uppercase tracking-widest">
            {match.league}
          </span>
        </div>

        <div className="flex items-center justify-between gap-6 mb-8">
          <div className="flex flex-col items-center gap-3 flex-1">
            {match.homeTeamLogo ? (
              <div className="h-20 w-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center p-2">
                <Image
                  src={match.homeTeamLogo}
                  alt={match.homeTeam}
                  width={64}
                  height={64}
                  className="w-full h-full object-contain"
                />
              </div>
            ) : (
              <div className="h-20 w-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 text-lg font-bold">
                {match.homeTeam.slice(0, 2)}
              </div>
            )}
            <span className="text-slate-100 text-lg font-bold">
              {match.homeTeam}
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-4xl font-black text-slate-100 tracking-tighter">
              {isLive
                ? `${match.homeScore} - ${match.awayScore}`
                : "VS"}
            </span>
            {match.subtitle && (
              <div className="bg-primary/20 text-primary px-2 py-0.5 rounded text-[10px] font-bold">
                {match.subtitle}
              </div>
            )}
          </div>
          <div className="flex flex-col items-center gap-3 flex-1">
            {match.awayTeamLogo ? (
              <div className="h-20 w-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center p-2">
                <Image
                  src={match.awayTeamLogo}
                  alt={match.awayTeam}
                  width={64}
                  height={64}
                  className="w-full h-full object-contain"
                />
              </div>
            ) : (
              <div className="h-20 w-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 text-lg font-bold">
                {match.awayTeam.slice(0, 2)}
              </div>
            )}
            <span className="text-slate-100 text-lg font-bold">
              {match.awayTeam}
            </span>
          </div>
        </div>

        <div className="border-t border-white/5 pt-4 flex justify-between items-center mb-8">
          <div>
            <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">
              Prize Pool
            </span>
            <p className="text-primary text-xl font-black">
              ${match.prizePool.toLocaleString()}
            </p>
          </div>
          <span className="text-slate-400 text-sm">
            {participantsLabel(match.participants)} entered
          </span>
        </div>

        <Link
          href={`/matches/${match.id}/build`}
          className="block w-full text-center bg-primary hover:bg-primary/90 text-background-dark py-4 rounded-xl font-black text-lg transition-all shadow-[0_0_20px_rgba(0,229,255,0.4)]"
        >
          Build your XI
        </Link>
        <p className="text-slate-500 text-xs text-center mt-3">
          Pick 11 players from this match. Stay within budget. Choose your
          captain. Compete on performance.
        </p>
      </div>
    </div>
  );
}
