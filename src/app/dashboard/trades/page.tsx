import { getTrades, getClosedPositions } from "@/lib/api-client";
import { TradeHistoryTable } from "@/components/trades/trade-history-table";
import { TradeJournalEntrySheet } from "@/components/trades/trade-journal-entry-sheet";
import { TradeAnalyticsPanel } from "@/components/trades/trade-analytics-panel";
import { TradesClientWrapper } from "./trades-client-wrapper";

interface TradesPageProps {
  searchParams: Promise<{ wallet?: string }>;
}

export default async function TradesPage({ searchParams }: TradesPageProps) {
  const { wallet } = await searchParams;
  if (!wallet) return null;

  const [trades, closedPositions] = await Promise.all([
    getTrades(wallet, 1000),
    getClosedPositions(wallet),
  ]);

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">Trade Analytics</h2>
      <TradeAnalyticsPanel trades={trades} />
      <TradesClientWrapper trades={trades} />
    </div>
  );
}
