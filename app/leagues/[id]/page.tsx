import Link from "next/link";
import { notFound } from "next/navigation";
import { mockLeagues } from "@/lib/data";

interface LeaguePageProps {
  params: Promise<{ id: string }>;
}

export default async function LeagueDetailPage({ params }: LeaguePageProps) {
  const { id } = await params;
  const league = mockLeagues.find((l) => l.id === id);
  if (!league) notFound();

  return (
    <div className="px-6 py-8 lg:px-20 max-w-2xl mx-auto w-full pb-24">
      <Link
        href="/leagues"
        className="inline-flex items-center gap-2 text-slate-400 hover:text-primary text-sm font-medium mb-8"
      >
        ← Back to leagues
      </Link>

      <div className="glass-card p-8 rounded-2xl mb-8">
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-slate-100 text-2xl font-black">{league.name}</h1>
          <span
            className={`text-[10px] font-black px-2 py-0.5 rounded uppercase ${
              league.type === "private"
                ? "bg-white/10 text-slate-400"
                : "bg-primary/10 text-primary border border-primary/20"
            }`}
          >
            {league.type}
          </span>
        </div>
        <p className="text-slate-500 text-sm mb-6">
          {league.type === "private"
            ? "Compete with your group. Invite with the code below."
            : "Open tournament. Enter before it starts."}
        </p>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-slate-500 block">Participants</span>
            <span className="text-slate-100 font-bold">
              {league.participants}
              {league.maxParticipants != null &&
                ` / ${league.maxParticipants}`}
            </span>
          </div>
          {league.entryFee != null && (
            <div>
              <span className="text-slate-500 block">Entry</span>
              <span className="text-primary font-black">${league.entryFee}</span>
            </div>
          )}
          {league.prizePool != null && (
            <div>
              <span className="text-slate-500 block">Prize pool</span>
              <span className="text-slate-100 font-bold">
                ${league.prizePool.toLocaleString()}
              </span>
            </div>
          )}
          {league.inviteCode && (
            <div className="col-span-2">
              <span className="text-slate-500 block">Invite code</span>
              <span className="text-primary font-mono font-bold">
                {league.inviteCode}
              </span>
            </div>
          )}
        </div>
      </div>

      <button
        type="button"
        className="w-full bg-primary hover:bg-primary/90 text-background-dark py-4 rounded-xl font-black transition-all shadow-[0_0_20px_rgba(0,229,255,0.4)]"
      >
        {league.type === "private" ? "Invite friends" : "Enter tournament"}
      </button>
    </div>
  );
}
