"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency, formatPercent, formatCompact } from "@/components/shared/format";
import { TrendingUp, TrendingDown, Wallet, Target } from "lucide-react";

interface PortfolioSummaryProps {
  totalValue: number;
  totalPnl: number;
  activePositions: number;
  winRate: number;
}

export function PortfolioSummary({
  totalValue,
  totalPnl,
  activePositions,
  winRate,
}: PortfolioSummaryProps) {
  const pnlPositive = totalPnl >= 0;

  const cards = [
    {
      title: "Total Value",
      value: formatCompact(totalValue),
      icon: Wallet,
      description: "Current portfolio value",
    },
    {
      title: "Total P&L",
      value: formatCurrency(totalPnl),
      icon: pnlPositive ? TrendingUp : TrendingDown,
      description: formatPercent(totalValue > 0 ? (totalPnl / totalValue) * 100 : 0),
      valueClassName: pnlPositive ? "text-emerald-500" : "text-red-500",
    },
    {
      title: "Active Positions",
      value: activePositions.toString(),
      icon: Target,
      description: "Open markets",
    },
    {
      title: "Win Rate",
      value: `${winRate.toFixed(1)}%`,
      icon: Target,
      description: "Resolved positions",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {card.title}
            </CardTitle>
            <card.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${card.valueClassName || ""}`}>
              {card.value}
            </div>
            <p className="text-xs text-muted-foreground mt-1">{card.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
