import { NextResponse } from "next/server";
import type { User } from "@/types";

// Placeholder: replace with auth and real user data later
export async function GET() {
  const user: User = {
    id: "1",
    displayName: "Captain",
    footballIQ: 145,
    balance: 1450,
  };
  return NextResponse.json(user);
}
