import Link from "next/link";
import { notFound } from "next/navigation";
import { mockContests } from "@/lib/data";

interface ContestPageProps {
  params: Promise<{ id: string }>;
}

export default async function ContestDetailPage({ params }: ContestPageProps) {
  const { id } = await params;
  const contest = mockContests.find((c) => c.id === id);
  if (!contest) notFound();

  const isLive = contest.status === "live";
  const isCompleted = contest.status === "completed";

  const mockRows: { rank: number; name: string; rating: number; isYou?: boolean }[] = [
    { rank: 1, name: "TacticalKing", rating: 8.4 },
    { rank: 2, name: "FormWatcher", rating: 8.2 },
    { rank: 3, name: "PunditPro", rating: 7.9 },
    { rank: 4, name: "LineupLegend", rating: 7.8 },
    { rank: 5, name: "MidfieldMind", rating: 7.7 },
  ];
  const isYouInTop5 = contest.myRank != null && contest.myRank >= 1 && contest.myRank <= 5;
  const leaderboard = isYouInTop5
    ? mockRows.map((r) => ({
        ...r,
        isYou: r.rank === contest.myRank,
        name: r.rank === contest.myRank ? "You" : r.name,
        rating: r.rank === contest.myRank ? (contest.myRating ?? r.rating) : r.rating,
      }))
    : [
        ...mockRows,
        ...(contest.myRank != null
          ? [
              {
                rank: contest.myRank,
                name: "You",
                rating: contest.myRating ?? 0,
                isYou: true,
              },
            ]
          : []),
      ].sort((a, b) => a.rank - b.rank);

  return (
    <div className="px-6 py-8 lg:px-20 max-w-2xl mx-auto w-full pb-24">
      <Link
        href="/contests"
        className="inline-flex items-center gap-2 text-slate-400 hover:text-primary text-sm font-medium mb-8"
      >
        ← Back to my contests
      </Link>

      <div className="glass-card p-6 rounded-2xl mb-8">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-slate-100 text-2xl font-black">
              {contest.matchLabel}
            </h1>
            <p className="text-slate-500 text-sm">{contest.league}</p>
          </div>
          <span
            className={`text-[10px] font-black px-2 py-0.5 rounded uppercase ${
              isLive
                ? "bg-primary/10 text-primary border border-primary/20 animate-pulse"
                : isCompleted
                  ? "bg-white/10 text-slate-400"
                  : "bg-white/10 text-slate-400"
            }`}
          >
            {contest.status}
          </span>
        </div>
        <div className="flex gap-6 text-sm">
          <div>
            <span className="text-slate-500 block">Prize pool</span>
            <span className="text-primary font-black">
              ${contest.prizePool.toLocaleString()}
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Entries</span>
            <span className="text-slate-100 font-bold">
              {contest.participants.toLocaleString()}
            </span>
          </div>
          {contest.myRank && (
            <div>
              <span className="text-slate-500 block">Your rank</span>
              <span className="text-premium-gold font-black">
                #{contest.myRank} · {contest.myRating?.toFixed(1)}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="glass-card p-6 rounded-2xl">
        <h2 className="text-slate-100 font-black text-lg mb-4">
          {isLive ? "Live leaderboard" : "Final standings"}
        </h2>
        <div className="space-y-2">
          {leaderboard.slice(0, 10).map((row) => (
            <div
              key={row.rank}
              className={`flex justify-between items-center py-3 px-4 rounded-xl ${
                (row as { isYou?: boolean }).isYou
                  ? "bg-primary/20 border border-primary/30"
                  : "bg-white/5"
              }`}
            >
              <span className="text-slate-100 font-bold">
                #{row.rank} {row.isYou ? "(You)" : row.name}
              </span>
              <span className="text-primary font-black">{row.rating.toFixed(1)}</span>
            </div>
          ))}
        </div>
        {isCompleted && (
          <button
            type="button"
            className="w-full mt-4 py-3 rounded-xl border border-white/20 text-slate-100 font-bold hover:bg-white/10 transition-all"
          >
            Share result
          </button>
        )}
      </div>
    </div>
  );
}
