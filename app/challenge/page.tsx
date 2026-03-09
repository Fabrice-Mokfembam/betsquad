import Link from "next/link";
import { ChallengeCreate } from "@/components/challenge/ChallengeCreate";

export default function ChallengePage() {
  return (
    <div className="px-6 py-8 lg:px-20 max-w-2xl mx-auto w-full pb-24">
      <div className="mb-10">
        <h1 className="text-slate-100 text-3xl font-black tracking-tight mb-2">
          Challenge a friend
        </h1>
        <p className="text-slate-400">
          Create a head-to-head. Share the link via WhatsApp or Telegram. When
          they join, you both build your XI for the same match — winner takes
          the prize.
        </p>
      </div>

      <ChallengeCreate />

      <div className="mt-12 glass-card p-6 rounded-2xl">
        <h3 className="text-slate-100 font-bold mb-2">How it works</h3>
        <ol className="text-slate-400 text-sm space-y-2 list-decimal list-inside">
          <li>Pick a match and set an entry fee (e.g. $5 each).</li>
          <li>Share your unique link with a friend.</li>
          <li>They join and build their XI for the same match.</li>
          <li>After the final whistle, the higher average rating wins.</li>
        </ol>
      </div>
    </div>
  );
}
