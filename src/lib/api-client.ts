import { GAMMA_API, DATA_API, CLOB_API, REVALIDATE } from "./constants";
import type { PublicProfile, Position, Trade, UserValue, MarketPrice } from "./types";

async function fetchJson<T>(url: string, revalidate: number): Promise<T | null> {
  try {
    const res = await fetch(url, { next: { revalidate, tags: ["polymarket"] } });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function getProfile(wallet: string): Promise<PublicProfile | null> {
  return fetchJson<PublicProfile>(
    `${GAMMA_API}/public-profile?address=${wallet}`,
    REVALIDATE.profile
  );
}

export async function getPositions(wallet: string): Promise<Position[]> {
  const data = await fetchJson<Position[]>(
    `${DATA_API}/positions?user=${wallet}&limit=500&sizeThreshold=0`,
    REVALIDATE.positions
  );
  return data ?? [];
}

export async function getClosedPositions(wallet: string): Promise<Position[]> {
  const data = await fetchJson<Position[]>(
    `${DATA_API}/closed-positions?user=${wallet}&limit=500`,
    REVALIDATE.closedPositions
  );
  return data ?? [];
}

export async function getTrades(wallet: string, limit = 500, offset = 0): Promise<Trade[]> {
  const data = await fetchJson<Trade[]>(
    `${DATA_API}/trades?user=${wallet}&limit=${limit}&offset=${offset}&takerOnly=true`,
    REVALIDATE.trades
  );
  return data ?? [];
}

export async function getTotalValue(wallet: string): Promise<number> {
  const data = await fetchJson<UserValue[]>(
    `${DATA_API}/value?user=${wallet}`,
    REVALIDATE.value
  );
  return data?.[0]?.value ?? 0;
}

export async function getPriceHistory(
  market: string,
  interval = "1w",
  fidelity = 60
): Promise<MarketPrice[]> {
  const data = await fetchJson<{ history: MarketPrice[] }>(
    `${CLOB_API}/prices-history?market=${market}&interval=${interval}&fidelity=${fidelity}`,
    REVALIDATE.priceHistory
  );
  return data?.history ?? [];
}
