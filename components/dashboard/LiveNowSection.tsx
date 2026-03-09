import Link from "next/link";
import { LiveMatchCard } from "./LiveMatchCard";
import type { Match } from "@/types";

interface LiveNowSectionProps {
  matches: Match[];
}

function participantsLabel(participants: number): string {
  if (participants >= 1000) return `+${(participants / 1000).toFixed(0)}k`;
  return `+${participants}`;
}

export function LiveNowSection({ matches }: LiveNowSectionProps) {
  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="h-2 w-2 rounded-full bg-primary animate-pulse-cyan shadow-[0_0_8px_rgba(0,229,255,1)]" />
          <h2 className="text-slate-100 text-2xl font-bold tracking-tight uppercase">
            Live Now
          </h2>
        </div>
        <Link
          href="/matches"
          className="text-primary text-sm font-bold flex items-center gap-1 hover:underline"
        >
          View all matches{" "}
          <svg
            className="w-3 h-3"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden
          >
            <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
          </svg>
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {matches.map((match) => (
          <LiveMatchCard
            key={match.id}
            match={match}
            participantsLabel={participantsLabel(match.participants)}
          />
        ))}
      </div>
    </div>
  );
}
