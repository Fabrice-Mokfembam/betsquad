import { NextResponse } from "next/server";
import { mockMatches } from "@/lib/data";

// Replace with real data source (DB, external API) later
export async function GET() {
  return NextResponse.json(mockMatches);
}
