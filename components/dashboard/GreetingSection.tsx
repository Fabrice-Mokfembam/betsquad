import Link from "next/link";

export function GreetingSection() {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
      <div className="space-y-2">
        <h1 className="text-slate-100 text-4xl sm:text-5xl font-black tracking-tight">
          {greeting},{" "}
          <span className="text-primary drop-shadow-[0_0_10px_rgba(0,229,255,0.4)]">
            Captain
          </span>
        </h1>
        <p className="text-slate-400 text-lg">
          UCL Matchday is underway. 12 games live. Your squad is ready.
        </p>
      </div>
      <div className="flex gap-3">
        <Link
          href="/challenge"
          className="glass-card px-6 py-3 rounded-xl text-slate-100 font-bold flex items-center gap-2 hover:bg-white/10 transition-all border border-white/20"
        >
          <svg
            className="w-5 h-5"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden
          >
            <path d="M18 9v-3c0-.55-.45-1-1-1h-3c-.55 0-1 .45-1 1v3H8V6c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v3H1v2h2v8h16v-8h2V9h-3zm-4 0h-2V6h2v3zm4 8H6v-4h12v4z" />
          </svg>
          Challenge Friend
        </Link>
        <Link
          href="/build"
          className="bg-primary hover:bg-primary/90 text-background-dark px-8 py-3 rounded-xl font-black flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(0,229,255,0.4)]"
        >
          <svg
            className="w-5 h-5"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
          </svg>
          BUILD YOUR XI
        </Link>
      </div>
    </div>
  );
}
