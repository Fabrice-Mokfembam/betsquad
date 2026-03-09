import Link from "next/link";
import { mockLeagues } from "@/lib/data";

export default function LeaguesPage() {
  const privateLeagues = mockLeagues.filter((l) => l.type === "private");
  const globalLeagues = mockLeagues.filter((l) => l.type === "global");

  return (
    <div className="px-6 py-8 lg:px-20 max-w-4xl mx-auto w-full pb-24">
      <div className="mb-10">
        <h1 className="text-slate-100 text-3xl font-black tracking-tight mb-2">
          Leagues
        </h1>
        <p className="text-slate-400">
          Private leagues with friends, or weekly global tournaments. Compete
          over matchweeks and seasons.
        </p>
      </div>

      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <svg
            className="w-5 h-5 text-primary"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden
          >
            <path d="M12 2l1.5 4.5L18 8l-3.5 2.5L16 15l-4-2.5L8 15l1-4.5L6 8l4.5-1.5L12 2z" />
          </svg>
          <h2 className="text-slate-100 text-xl font-bold uppercase">
            Private leagues
          </h2>
        </div>
        <p className="text-slate-500 text-sm mb-6">
          Create or join with a code. Compete with your group over a matchweek
          or full season.
        </p>
        <div className="space-y-4 mb-8">
          {privateLeagues.map((league) => (
            <div
              key={league.id}
              className="glass-card p-6 rounded-2xl hover:border-primary/40 transition-all"
            >
              <div className="flex justify-between items-start flex-wrap gap-4">
                <div>
                  <h3 className="text-slate-100 font-bold text-lg">
                    {league.name}
                  </h3>
                  <p className="text-slate-500 text-sm mt-1">
                    {league.participants}
                    {league.maxParticipants != null &&
                      ` / ${league.maxParticipants}`}{" "}
                    members
                  </p>
                  {league.inviteCode && (
                    <p className="text-primary text-xs font-mono mt-2">
                      Code: {league.inviteCode}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  {league.entryFee != null && (
                    <p className="text-slate-400 text-sm">
                      Entry ${league.entryFee} · Pool $
                      {league.prizePool?.toLocaleString()}
                    </p>
                  )}
                </div>
              </div>
              <Link
                href={`/leagues/${league.id}`}
                className="inline-block mt-4 text-primary text-sm font-bold hover:underline"
              >
                View league →
              </Link>
            </div>
          ))}
        </div>
        <button
          type="button"
          className="glass-card px-6 py-3 rounded-xl text-slate-100 font-bold flex items-center gap-2 hover:bg-white/10 transition-all border border-white/20"
        >
          Create league
        </button>
      </section>

      <section>
        <div className="flex items-center gap-3 mb-6">
          <div className="h-2 w-2 rounded-full bg-primary" />
          <h2 className="text-slate-100 text-xl font-bold uppercase">
            Global tournaments
          </h2>
        </div>
        <p className="text-slate-500 text-sm mb-6">
          Open weekly competitions with prize pools. Enter with an entry fee;
          highest-rated XIs win.
        </p>
        <div className="space-y-4">
          {globalLeagues.map((league) => (
            <Link
              key={league.id}
              href={`/leagues/${league.id}`}
              className="glass-card p-6 rounded-2xl block hover:border-primary/40 transition-all"
            >
              <div className="flex justify-between items-start flex-wrap gap-4">
                <div>
                  <h3 className="text-slate-100 font-bold text-lg">
                    {league.name}
                  </h3>
                  <p className="text-slate-500 text-sm mt-1">
                    {league.participants.toLocaleString()}
                    {league.maxParticipants != null &&
                      ` / ${league.maxParticipants.toLocaleString()}`}{" "}
                    entered
                  </p>
                  {league.startsIn && (
                    <p className="text-slate-400 text-xs mt-2">
                      Starts in {league.startsIn}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-primary font-black">
                    ${league.prizePool?.toLocaleString()} pool
                  </p>
                  <p className="text-slate-500 text-sm">
                    Entry ${league.entryFee}
                  </p>
                </div>
              </div>
              <span className="inline-block mt-3 text-primary text-sm font-bold">
                Enter tournament →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
