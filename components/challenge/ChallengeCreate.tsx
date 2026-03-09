"use client";

import { useState } from "react";
import Link from "next/link";
import { mockMatches } from "@/lib/data";

export function ChallengeCreate() {
  const [matchId, setMatchId] = useState(mockMatches[0]?.id ?? "");
  const [entryFee, setEntryFee] = useState(5);
  const [linkCopied, setLinkCopied] = useState(false);

  const match = mockMatches.find((m) => m.id === matchId);
  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/challenge/join?ref=${matchId}&fee=${entryFee}`
      : `https://betsquad.com/challenge/join?ref=${matchId}&fee=${entryFee}`;

  const copyLink = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    }
  };

  return (
    <div className="glass-card p-6 rounded-2xl space-y-6">
      <div>
        <label className="block text-slate-100 font-bold text-sm mb-2">
          Select match
        </label>
        <select
          value={matchId}
          onChange={(e) => setMatchId(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-100 font-medium focus:border-primary focus:outline-none"
        >
          {mockMatches.map((m) => (
            <option key={m.id} value={m.id}>
              {m.homeTeam} vs {m.awayTeam} ({m.league})
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-slate-100 font-bold text-sm mb-2">
          Entry fee (each)
        </label>
        <div className="flex gap-2">
          {[0, 5, 10, 20].map((fee) => (
            <button
              key={fee}
              type="button"
              onClick={() => setEntryFee(fee)}
              className={`flex-1 py-2 rounded-xl font-bold text-sm transition-all ${
                entryFee === fee
                  ? "bg-primary text-background-dark"
                  : "bg-white/5 text-slate-400 hover:bg-white/10"
              }`}
            >
              {fee === 0 ? "Free" : `$${fee}`}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-white/5 pt-4">
        <p className="text-slate-500 text-sm mb-2">Share this link</p>
        <div className="flex gap-2">
          <input
            type="text"
            readOnly
            value={shareUrl}
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-slate-400 text-sm truncate"
          />
          <button
            type="button"
            onClick={copyLink}
            className="bg-primary text-background-dark px-4 py-2 rounded-xl font-bold text-sm hover:bg-primary/90 transition-all shrink-0"
          >
            {linkCopied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      <div className="flex gap-3">
        <a
          href={`https://wa.me/?text=${encodeURIComponent(`Challenge you on BetSquad: ${shareUrl}`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center glass-card py-3 rounded-xl text-slate-100 font-bold border border-white/20 hover:bg-white/10 transition-all"
        >
          WhatsApp
        </a>
        <a
          href={`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent("Challenge you on BetSquad")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center glass-card py-3 rounded-xl text-slate-100 font-bold border border-white/20 hover:bg-white/10 transition-all"
        >
          Telegram
        </a>
      </div>

      {match && (
        <p className="text-slate-500 text-xs">
          You’ll both build your XI for {match.homeTeam} vs {match.awayTeam}.
          Winner takes {entryFee === 0 ? "bragging rights" : `$${entryFee * 2}`}.
        </p>
      )}
    </div>
  );
}
