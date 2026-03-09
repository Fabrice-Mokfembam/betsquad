import { LiveNowSection } from "@/components/dashboard/LiveNowSection";
import { MatchCardUpcoming } from "@/components/matches/MatchCardUpcoming";
import { mockMatches, mockUpcomingMatches } from "@/lib/data";

export default function MatchesPage() {
  const liveMatches = mockMatches.filter((m) => m.status === "live");

  return (
    <div className="px-6 py-8 lg:px-20 max-w-7xl mx-auto w-full pb-24">
      <div className="mb-10">
        <h1 className="text-slate-100 text-3xl font-black tracking-tight mb-2">
          Pick a match
        </h1>
        <p className="text-slate-400">
          Choose a fixture, build your XI, and compete on performance — not
          luck.
        </p>
      </div>

      {liveMatches.length > 0 && (
        <div className="mb-12">
          <LiveNowSection matches={liveMatches} />
        </div>
      )}

      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="h-2 w-2 rounded-full bg-slate-500" />
          <h2 className="text-slate-100 text-xl font-bold tracking-tight uppercase">
            Upcoming fixtures
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockUpcomingMatches.map((match) => (
            <MatchCardUpcoming key={match.id} match={match} />
          ))}
        </div>
      </div>
    </div>
  );
}
