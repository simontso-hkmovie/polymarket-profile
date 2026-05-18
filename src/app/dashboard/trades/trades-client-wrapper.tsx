"use client";

import { useState } from "react";
import { TradeHistoryTable } from "@/components/trades/trade-history-table";
import { TradeJournalEntrySheet } from "@/components/trades/trade-journal-entry";
import type { Trade } from "@/lib/types";

export function TradesClientWrapper({ trades }: { trades: Trade[] }) {
  const [selectedTrade, setSelectedTrade] = useState<Trade | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <>
      <TradeHistoryTable
        trades={trades}
        onTradeSelect={(trade) => {
          setSelectedTrade(trade);
          setSheetOpen(true);
        }}
      />
      <TradeJournalEntrySheet
        trade={selectedTrade}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
      />
    </>
  );
}
