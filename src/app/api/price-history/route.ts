import { NextRequest, NextResponse } from "next/server";
import { CLOB_API } from "@/lib/constants";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const market = searchParams.get("market");
  const interval = searchParams.get("interval") || "1w";
  const fidelity = searchParams.get("fidelity") || "60";

  if (!market) {
    return NextResponse.json({ error: "market parameter required" }, { status: 400 });
  }

  try {
    const res = await fetch(
      `${CLOB_API}/prices-history?market=${market}&interval=${interval}&fidelity=${fidelity}`,
      { next: { revalidate: 300, tags: ["polymarket"] } }
    );
    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ history: [] });
  }
}
