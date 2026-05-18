"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/components/shared/format";
import { calculateTradeStats } from "@/lib/calculations";
import type { Trade } from "@/lib/types";

interface TradeAnalyticsPanelProps {
  trades: Trade[];
}

export function TradeAnalyticsPanel({ trades }: TradeAnalyticsPanelProps) {
  const stats = calculateTradeStats(trades);

  const items = [
    { label: "Total Trades", value: stats.total.toString() },
    { label: "Buy / Sell", value: `${stats.buys} / ${stats.sells}` },
    { label: "Total Volume", value: formatCurrency(stats.totalVolume) },
    { label: "Avg Trade Size", value: formatCurrency(stats.avgSize) },
  ];

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <Card key={item.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {item.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold">{item.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {stats.topMarkets.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Most Traded Markets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {stats.topMarkets.map((m, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground truncate max-w-[300px]">
                    {m.title}
                  </span>
                  <span className="font-medium">{m.count} trades</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
