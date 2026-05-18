import type { Position, Trade } from "./types";

export function calculateWinRate(closedPositions: Position[]): number {
  if (closedPositions.length === 0) return 0;
  const wins = closedPositions.filter((p) => p.realizedPnl > 0).length;
  return (wins / closedPositions.length) * 100;
}

export function calculateTotalPnl(positions: Position[]): number {
  return positions.reduce((sum, p) => sum + (p.cashPnl || 0), 0);
}

export function aggregateVolumeByDate(
  trades: Trade[]
): { date: string; volume: number }[] {
  const map = new Map<string, number>();
  for (const t of trades) {
    const date = new Date(t.timestamp * 1000).toISOString().slice(0, 10);
    map.set(date, (map.get(date) || 0) + t.size * t.price);
  }
  return Array.from(map.entries())
    .map(([date, volume]) => ({ date, volume }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function calculateCumulativePnl(
  closedPositions: Position[]
): { date: string; pnl: number }[] {
  // Use trade timestamps to approximate; fall back to endDate
  const sorted = [...closedPositions]
    .filter((p) => p.endDate)
    .sort((a, b) => a.endDate.localeCompare(b.endDate));

  let cumulative = 0;
  return sorted.map((p) => {
    cumulative += p.realizedPnl || 0;
    return { date: p.endDate.slice(0, 10), pnl: cumulative };
  });
}

export function calculateValueDistribution(
  positions: Position[]
): { title: string; value: number }[] {
  return positions
    .filter((p) => p.currentValue > 0)
    .sort((a, b) => b.currentValue - a.currentValue)
    .slice(0, 10)
    .map((p) => ({
      title: p.title.length > 40 ? p.title.slice(0, 40) + "..." : p.title,
      value: p.currentValue,
    }));
}

export function calculateTradeStats(trades: Trade[]) {
  const buys = trades.filter((t) => t.side === "BUY").length;
  const sells = trades.filter((t) => t.side === "SELL").length;
  const totalVolume = trades.reduce((sum, t) => sum + t.size * t.price, 0);
  const avgSize = trades.length > 0 ? totalVolume / trades.length : 0;

  // Most traded markets
  const marketCounts = new Map<string, { title: string; count: number }>();
  for (const t of trades) {
    const existing = marketCounts.get(t.conditionId);
    if (existing) {
      existing.count++;
    } else {
      marketCounts.set(t.conditionId, { title: t.title, count: 1 });
    }
  }
  const topMarkets = Array.from(marketCounts.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return { buys, sells, totalVolume, avgSize, topMarkets, total: trades.length };
}
