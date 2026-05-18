import { NextRequest, NextResponse } from "next/server";
import { getProfile, getTotalValue } from "@/lib/api-client";

export async function GET(request: NextRequest) {
  const wallet = request.nextUrl.searchParams.get("wallet");
  if (!wallet) {
    return NextResponse.json({ error: "wallet required" }, { status: 400 });
  }

  const [profile, totalValue] = await Promise.all([
    getProfile(wallet),
    getTotalValue(wallet),
  ]);

  return NextResponse.json({ profile, totalValue });
}
