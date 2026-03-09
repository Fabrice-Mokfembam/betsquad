import { NextResponse } from "next/server";

// Placeholder: replace with real data source later
export async function GET() {
  const leagues = [
    { id: "1", name: "Champions League", slug: "ucl" },
    { id: "2", name: "Premier League", slug: "premier-league" },
    { id: "3", name: "Bundesliga", slug: "bundesliga" },
  ];
  return NextResponse.json(leagues);
}
