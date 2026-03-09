import Link from "next/link";
import type { Challenge } from "@/types";

interface UpcomingChallengesCardProps {
  challenge: Challenge;
}

export function UpcomingChallengesCard({
  challenge,
}: UpcomingChallengesCardProps) {
  return (
    <div className="glass-card p-8 rounded-3xl bg-gradient-to-br from-primary/10 to-transparent border-primary/20">
      <div className="flex flex-col h-full justify-between">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <svg
              className="w-6 h-6 text-premium-gold"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden
            >
              <path d="M12 2l1.5 4.5L18 8l-3.5 2.5L16 15l-4-2.5L8 15l1-4.5L6 8l4.5-1.5L12 2z" />
            </svg>
            <h3 className="text-slate-100 text-2xl font-black tracking-tight uppercase">
              Upcoming Challenges
            </h3>
          </div>
          <p className="text-slate-400 mb-6">{challenge.description}</p>
          <div className="flex items-center gap-8 mb-8">
            <div className="flex flex-col">
              <span className="text-slate-500 text-[10px] font-black uppercase tracking-wider">
                Starts In
              </span>
              <span className="text-slate-100 text-xl font-black">
                {challenge.startsIn}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-slate-500 text-[10px] font-black uppercase tracking-wider">
                Participants
              </span>
              <span className="text-slate-100 text-xl font-black">
                {challenge.participants.toLocaleString()} /{" "}
                {challenge.maxParticipants.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
        <Link
          href="/challenges/enter"
          className="w-full bg-white/10 hover:bg-white/20 border border-white/20 py-4 rounded-2xl font-black text-slate-100 transition-all uppercase tracking-widest text-center block"
        >
          ENTER TOURNAMENT
        </Link>
      </div>
    </div>
  );
}
