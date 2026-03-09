import Link from "next/link";
import { mockContests } from "@/lib/data";
import { CreateEntryBar } from "@/components/dashboard/CreateEntryBar";

export default function ContestsPage() {
  const live = mockContests.filter((c) => c.status === "live");
  const upcoming = mockContests.filter((c) => c.status === "upcoming");
  const completed = mockContests.filter((c) => c.status === "completed");

  return (
    <div className="px-6 py-8 lg:px-20 max-w-4xl mx-auto w-full pb-24">
      <div className="mb-10">
        <h1 className="text-slate-100 text-3xl font-black tracking-tight mb-2">
          My contests
        </h1>
        <p className="text-slate-400">
          Live leaderboards, upcoming entries, and past results. Your football
          IQ in action.
        </p>
      </div>

      {live.length > 0 && (
        <section className="mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <h2 className="text-slate-100 text-xl font-bold uppercase">
              Live now
            </h2>
          </div>
          <div className="space-y-4">
            {live.map((c) => (
              <Link
                key={c.id}
                href={`/contests/${c.id}`}
                className="glass-card p-6 rounded-2xl block hover:border-primary/40 transition-all"
              >
                <div className="flex justify-between items-start flex-wrap gap-4">
                  <div>
                    <p className="text-slate-100 font-bold">{c.matchLabel}</p>
                    <p className="text-slate-500 text-sm">{c.league}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-primary font-black text-lg">
                      #{c.myRank} · {c.myRating?.toFixed(1)} avg
                    </p>
                    <p className="text-slate-500 text-xs">
                      Prize pool ${c.prizePool.toLocaleString()}
                    </p>
                  </div>
                </div>
                <span className="inline-block mt-3 text-primary text-sm font-bold">
                  View leaderboard →
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {upcoming.length > 0 && (
        <section className="mb-10">
          <h2 className="text-slate-400 text-xl font-bold uppercase mb-6">
            Upcoming
          </h2>
          <div className="space-y-4">
            {upcoming.map((c) => (
              <div
                key={c.id}
                className="glass-card p-6 rounded-2xl border-white/5"
              >
                <div className="flex justify-between items-start flex-wrap gap-4">
                  <div>
                    <p className="text-slate-100 font-bold">{c.matchLabel}</p>
                    <p className="text-slate-500 text-sm">
                      {c.league} · {c.kickoff}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-400 text-sm">
                      Entry ${c.entryFee} · Pool ${c.prizePool.toLocaleString()}
                    </p>
                  </div>
                </div>
                <p className="text-slate-500 text-xs mt-3">
                  Your XI is locked. Leaderboard goes live at kickoff.
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {completed.length > 0 && (
        <section>
          <h2 className="text-slate-400 text-xl font-bold uppercase mb-6">
            Completed
          </h2>
          <div className="space-y-4">
            {completed.map((c) => (
              <Link
                key={c.id}
                href={`/contests/${c.id}`}
                className="glass-card p-6 rounded-2xl block hover:border-primary/40 transition-all"
              >
                <div className="flex justify-between items-start flex-wrap gap-4">
                  <div>
                    <p className="text-slate-100 font-bold">{c.matchLabel}</p>
                    <p className="text-slate-500 text-sm">{c.league}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-primary font-black text-lg">
                      #{c.myRank} · {c.myRating?.toFixed(1)} avg
                    </p>
                    <p className="text-slate-500 text-xs">Final result</p>
                  </div>
                </div>
                <span className="inline-block mt-3 text-primary text-sm font-bold">
                  View result & share →
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {mockContests.length === 0 && (
        <div className="glass-card p-12 rounded-2xl text-center">
          <p className="text-slate-400 mb-4">
            You haven’t entered any contests yet.
          </p>
          <Link
            href="/matches"
            className="inline-block bg-primary text-background-dark px-6 py-3 rounded-xl font-black hover:bg-primary/90 transition-all"
          >
            Pick a match & build your XI
          </Link>
        </div>
      )}

      <CreateEntryBar />
    </div>
  );
}
