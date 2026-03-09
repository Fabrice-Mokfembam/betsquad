import Link from "next/link";
import { notFound } from "next/navigation";
import { mockMatches, mockUpcomingMatches } from "@/lib/data";
import { BuildXIForm } from "@/components/build/BuildXIForm";

interface BuildPageProps {
  params: Promise<{ id: string }>;
}

export default async function BuildXIPage({ params }: BuildPageProps) {
  const { id } = await params;
  const allMatches = [...mockMatches, ...mockUpcomingMatches];
  const match = allMatches.find((m) => m.id === id);
  if (!match) notFound();

  return (
    <div className="px-6 py-8 lg:px-20 max-w-5xl mx-auto w-full pb-24">
      <Link
        href={`/matches/${id}`}
        className="inline-flex items-center gap-2 text-slate-400 hover:text-primary text-sm font-medium mb-8"
      >
        ← Back to match
      </Link>

      <div className="mb-8">
        <h1 className="text-slate-100 text-3xl font-black tracking-tight mb-2">
          Build your XI
        </h1>
        <p className="text-slate-400">
          {match.homeTeam} vs {match.awayTeam} — Pick 11 players. Stay within
          budget. Captain counts double.
        </p>
      </div>

      <BuildXIForm matchId={match.id} matchLabel={`${match.homeTeam} vs ${match.awayTeam}`} />
    </div>
  );
}
