"use client";

import { useState } from "react";
import Link from "next/link";

const BUDGET = 100;
const FORMATIONS = [
  { id: "4-3-3", label: "4-3-3" },
  { id: "4-4-2", label: "4-4-2" },
  { id: "3-5-2", label: "3-5-2" },
];

// Placeholder squad for this match (in real app from API)
const MOCK_POOL = [
  { id: "p1", name: "Courtois", position: "GK", team: "R. Madrid", cost: 8 },
  { id: "p2", name: "Ederson", position: "GK", team: "Man City", cost: 9 },
  { id: "p3", name: "Rüdiger", position: "DEF", team: "R. Madrid", cost: 7 },
  { id: "p4", name: "Walker", position: "DEF", team: "Man City", cost: 7 },
  { id: "p5", name: "Stones", position: "DEF", team: "Man City", cost: 8 },
  { id: "p6", name: "Mendy", position: "DEF", team: "R. Madrid", cost: 6 },
  { id: "p7", name: "De Bruyne", position: "MID", team: "Man City", cost: 10 },
  { id: "p8", name: "Bellingham", position: "MID", team: "R. Madrid", cost: 10 },
  { id: "p9", name: "Rodri", position: "MID", team: "Man City", cost: 9 },
  { id: "p10", name: "Vinicius Jr", position: "FWD", team: "R. Madrid", cost: 10 },
  { id: "p11", name: "Haaland", position: "FWD", team: "Man City", cost: 10 },
  { id: "p12", name: "Valverde", position: "MID", team: "R. Madrid", cost: 8 },
  { id: "p13", name: "Foden", position: "FWD", team: "Man City", cost: 9 },
];

interface BuildXIFormProps {
  matchId: string;
  matchLabel: string;
}

export function BuildXIForm({ matchId, matchLabel }: BuildXIFormProps) {
  const [formation, setFormation] = useState("4-3-3");
  const [selected, setSelected] = useState<string[]>([]);
  const [captainId, setCaptainId] = useState<string | null>(null);
  const [predictions, setPredictions] = useState<Record<string, string>>({});

  const spent = selected.reduce((sum, id) => {
    const p = MOCK_POOL.find((x) => x.id === id);
    return sum + (p?.cost ?? 0);
  }, 0);
  const remaining = BUDGET - spent;
  const isFull = selected.length === 11;
  const canSubmit = isFull && remaining >= 0 && captainId;

  const togglePlayer = (id: string) => {
    const p = MOCK_POOL.find((x) => x.id === id);
    if (!p) return;
    if (selected.includes(id)) {
      setSelected(selected.filter((x) => x !== id));
      if (captainId === id) setCaptainId(null);
    } else if (selected.length < 11 && remaining >= p.cost) {
      setSelected([...selected, id]);
    }
  };

  return (
    <div className="space-y-8">
      <div className="glass-card p-6 rounded-2xl">
        <h3 className="text-slate-100 font-bold mb-4">Formation</h3>
        <div className="flex gap-3">
          {FORMATIONS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFormation(f.id)}
              className={`px-4 py-2 rounded-xl font-bold text-sm transition-all ${
                formation === f.id
                  ? "bg-primary text-background-dark"
                  : "bg-white/5 text-slate-400 hover:bg-white/10"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card p-6 rounded-2xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-slate-100 font-bold">Budget</h3>
          <span
            className={`font-black ${
              remaining >= 0 ? "text-primary" : "text-red-400"
            }`}
          >
            {remaining} coins left
          </span>
        </div>
        <div className="h-3 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{
              width: `${Math.max(0, (spent / BUDGET) * 100)}%`,
            }}
          />
        </div>
        <p className="text-slate-500 text-xs mt-2">
          Total: {spent} / {BUDGET} — {selected.length}/11 players
        </p>
      </div>

      <div className="glass-card p-6 rounded-2xl">
        <h3 className="text-slate-100 font-bold mb-2">Your XI</h3>
        <p className="text-slate-500 text-sm mb-4">
          Click a player to set as captain (rating ×2). Optional: predict their
          rating for bonus points.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 min-h-[120px]">
          {selected.length === 0 ? (
            <p className="text-slate-500 col-span-full text-sm">
              Select players from the pool below.
            </p>
          ) : (
            selected.map((id) => {
              const p = MOCK_POOL.find((x) => x.id === id);
              if (!p) return null;
              return (
                <div
                  key={id}
                  className="bg-white/5 rounded-xl p-3 border border-white/5 flex flex-col gap-1"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-slate-100 font-bold text-sm truncate">
                      {p.name}
                    </span>
                    {captainId === id && (
                      <span className="text-premium-gold text-xs font-black">
                        C
                      </span>
                    )}
                  </div>
                  <span className="text-slate-500 text-[10px] uppercase">
                    {p.position} · {p.cost}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setCaptainId(captainId === id ? null : id)
                    }
                    className="text-primary text-[10px] font-bold hover:underline"
                  >
                    {captainId === id ? "Remove captain" : "Set captain"}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>

      <div className="glass-card p-6 rounded-2xl">
        <h3 className="text-slate-100 font-bold mb-4">Player pool</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {MOCK_POOL.map((p) => {
            const isSelected = selected.includes(p.id);
            const canAdd =
              !isSelected && selected.length < 11 && remaining >= p.cost;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => togglePlayer(p.id)}
                disabled={!isSelected && !canAdd}
                className={`rounded-xl p-3 text-left border transition-all ${
                  isSelected
                    ? "bg-primary/20 border-primary/40 text-slate-100"
                    : canAdd
                      ? "bg-white/5 border-white/10 text-slate-100 hover:border-primary/40"
                      : "bg-white/5 border-white/5 text-slate-600 cursor-not-allowed"
                }`}
              >
                <span className="font-bold text-sm block">{p.name}</span>
                <span className="text-slate-500 text-[10px] uppercase">
                  {p.position} · {p.team}
                </span>
                <span className="text-primary text-xs font-black mt-1">
                  {p.cost} coins
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href={`/matches/${matchId}`}
          className="flex-1 text-center glass-card py-4 rounded-xl text-slate-100 font-bold border border-white/20 hover:bg-white/10 transition-all"
        >
          Cancel
        </Link>
        <button
          type="button"
          disabled={!canSubmit}
          className="flex-1 bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-background-dark py-4 rounded-xl font-black transition-all shadow-[0_0_20px_rgba(0,229,255,0.4)]"
        >
          Submit entry
        </button>
      </div>
    </div>
  );
}
