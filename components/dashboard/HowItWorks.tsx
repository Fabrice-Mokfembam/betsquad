import Link from "next/link";

const STEPS = [
  {
    num: "01",
    title: "Pick a match",
    desc: "Choose from live or upcoming fixtures.",
    href: "/matches",
  },
  {
    num: "02",
    title: "Build your XI",
    desc: "Select 11 players from that match. Stay within budget. Choose your captain (rating ×2).",
    href: "/matches",
  },
  {
    num: "03",
    title: "Optional: predict ratings",
    desc: "Guess each player’s rating for bonus points.",
    href: "/matches",
  },
  {
    num: "04",
    title: "Compete live",
    desc: "Ratings update in real time. Climb the leaderboard until the final whistle.",
    href: "/contests",
  },
  {
    num: "05",
    title: "Highest average wins",
    desc: "Your XI’s average rating decides the result. Football knowledge, not luck.",
    href: "/contests",
  },
];

export function HowItWorks() {
  return (
    <section className="glass-card p-8 rounded-3xl">
      <h2 className="text-slate-100 text-2xl font-black tracking-tight mb-2">
        How it works
      </h2>
      <p className="text-slate-400 text-sm mb-8">
        Simple to get, deep to master. Your edge is your football knowledge.
      </p>
      <div className="space-y-6">
        {STEPS.map((step) => (
          <div
            key={step.num}
            className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-primary/20 transition-colors"
          >
            <span className="text-primary font-black text-lg shrink-0 w-10">
              {step.num}
            </span>
            <div>
              <h3 className="text-slate-100 font-bold">{step.title}</h3>
              <p className="text-slate-500 text-sm mt-0.5">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <Link
        href="/matches"
        className="inline-block mt-6 text-primary font-bold text-sm hover:underline"
      >
        Pick a match and build your XI →
      </Link>
    </section>
  );
}
