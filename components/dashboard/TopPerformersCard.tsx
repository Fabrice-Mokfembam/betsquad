import Image from "next/image";
import type { Player } from "@/types";

interface TopPerformersCardProps {
  players: Player[];
}

export function TopPerformersCard({ players }: TopPerformersCardProps) {
  return (
    <div className="glass-card p-8 rounded-3xl relative overflow-hidden">
      <div className="relative z-10">
        <h3 className="text-slate-100 text-2xl font-black mb-2 italic tracking-tighter">
          TOP PERFORMERS
        </h3>
        <p className="text-slate-400 text-sm mb-6">
          Players tracking for a 90+ rating tonight.
        </p>
        <div className="space-y-4">
          {players.map((player) => (
            <div
              key={player.id}
              className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-slate-800 overflow-hidden relative">
                  {player.image ? (
                    <Image
                      src={player.image}
                      alt={player.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  ) : (
                    <span className="flex w-full h-full items-center justify-center text-slate-400 text-sm font-bold">
                      {player.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-slate-100 font-bold">{player.name}</p>
                  <p className="text-slate-500 text-[10px] font-bold uppercase">
                    {player.team} • {player.position}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-primary text-xl font-black italic">
                  {player.estRating.toFixed(1)}
                </p>
                <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">
                  Est Rating
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute -right-10 -bottom-10 opacity-10">
        <svg
          className="w-[160px] h-[160px] text-primary"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden
        >
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" />
        </svg>
      </div>
    </div>
  );
}
