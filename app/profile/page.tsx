import Image from "next/image";
import Link from "next/link";
import { mockContests } from "@/lib/data";

const AVATAR_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBldrEKlLmHIH6SeWyP3rCg4LRePJO9Z4zwUID3CsikxmogW9Ppm0IfIYVMeK1gQADVZIqwVYnYw-csNovjELsj4QylRsY7H75bqwPNlaq7S0KC-k7kXbe4ESNtlOmxAnABj65S1amol6iA1z38veTqx0C8sSehbOUNRaQBXN22wZ726znoAvTAKAPMGSHWNm7a_FqADBgiFjvdKtK-2BvVftMkIO4qFMepXaZT_fPSek7cuBJoXYzGeMMrFDKdLcygKbiCVoBAiJY";

const RANKS = [
  { id: "bronze", label: "Bronze", min: 0, color: "text-amber-700" },
  { id: "silver", label: "Silver", min: 50, color: "text-slate-400" },
  { id: "gold", label: "Gold", min: 100, color: "text-premium-gold" },
  { id: "elite", label: "Elite", min: 150, color: "text-primary" },
  { id: "legend", label: "Legend", min: 200, color: "text-purple-400" },
] as const;

function getRank(iq: number) {
  for (let i = RANKS.length - 1; i >= 0; i--) {
    if (iq >= RANKS[i].min) return RANKS[i];
  }
  return RANKS[0];
}

export default function ProfilePage() {
  const iq = 145;
  const balance = 1450;
  const rank = getRank(iq);
  const completed = mockContests.filter((c) => c.status === "completed");

  return (
    <div className="px-6 py-8 lg:px-20 max-w-2xl mx-auto w-full pb-24">
      <div className="glass-card p-8 rounded-2xl mb-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="h-24 w-24 rounded-full border-2 border-primary overflow-hidden relative shrink-0">
            <Image
              src={AVATAR_URL}
              alt="Profile"
              fill
              className="object-cover"
              sizes="96px"
            />
          </div>
          <div className="text-center sm:text-left">
            <h1 className="text-slate-100 text-2xl font-black">Captain</h1>
            <p className="text-slate-500 text-sm">Your football intelligence, in numbers.</p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-4 mt-4">
              <div className="flex items-center gap-2 bg-gradient-to-r from-premium-gold to-yellow-700 px-4 py-2 rounded-full border border-yellow-300/30">
                <span className="text-background-dark text-sm font-black">
                  Football IQ: {iq}
                </span>
              </div>
              <div
                className={`px-4 py-2 rounded-full border font-black text-sm ${rank.color} ${
                  rank.id === "gold"
                    ? "border-premium-gold/50 bg-premium-gold/10"
                    : "border-white/20 bg-white/5"
                }`}
              >
                {rank.label}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card p-6 rounded-2xl mb-8">
        <h2 className="text-slate-100 font-black text-lg mb-2">
          Football IQ system
        </h2>
        <p className="text-slate-500 text-sm mb-4">
          Your IQ grows with every contest. Win, predict accurately, and build
          high-rated XIs to climb the tiers. Reputation that lasts.
        </p>
        <div className="flex flex-wrap gap-2">
          {RANKS.map((r) => (
            <span
              key={r.id}
              className={`text-xs font-bold px-2 py-1 rounded ${
                r.id === rank.id
                  ? "bg-primary/20 text-primary border border-primary/40"
                  : "bg-white/5 text-slate-500"
              }`}
            >
              {r.label}
            </span>
          ))}
        </div>
      </div>

      <div className="glass-card p-6 rounded-2xl mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-slate-100 font-bold">Balance</h2>
          <span className="text-primary font-black text-xl">
            ${balance.toLocaleString()}
          </span>
        </div>
        <p className="text-slate-500 text-xs">
          Use balance to enter paid contests. Withdraw or top up (coming soon).
        </p>
      </div>

      <div className="glass-card p-6 rounded-2xl">
        <h2 className="text-slate-100 font-bold mb-4">Recent results</h2>
        {completed.length > 0 ? (
          <ul className="space-y-3">
            {completed.slice(0, 5).map((c) => (
              <li key={c.id}>
                <Link
                  href={`/contests/${c.id}`}
                  className="flex justify-between items-center py-2 border-b border-white/5 last:border-0 hover:text-primary transition-colors"
                >
                  <span className="text-slate-100 text-sm font-medium">
                    {c.matchLabel}
                  </span>
                  <span className="text-primary font-black text-sm">
                    #{c.myRank} · {c.myRating?.toFixed(1)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-slate-500 text-sm">
            No completed contests yet.{" "}
            <Link href="/matches" className="text-primary font-bold hover:underline">
              Enter a match
            </Link>
            .
          </p>
        )}
      </div>
    </div>
  );
}
