"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MarketPriceChart } from "./market-price-chart";
import { formatCurrency, formatPercent } from "@/components/shared/format";
import type { Position } from "@/lib/types";

interface MarketDetailPanelProps {
  position: Position | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MarketDetailPanel({ position, open, onOpenChange }: MarketDetailPanelProps) {
  if (!position) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="text-left pr-6">{position.title}</SheetTitle>
        </SheetHeader>
        <div className="space-y-4 mt-4">
          <div className="flex items-center gap-2">
            <Badge variant={position.outcome === "Yes" ? "default" : "secondary"}>
              {position.outcome}
            </Badge>
            <span className="text-2xl font-bold">{(position.curPrice * 100).toFixed(1)}%</span>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Position Size</p>
              <p className="font-medium">{position.size.toFixed(2)} shares</p>
            </div>
            <div>
              <p className="text-muted-foreground">Avg Entry Price</p>
              <p className="font-medium">{position.avgPrice.toFixed(3)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Current Value</p>
              <p className="font-medium">{formatCurrency(position.currentValue)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">P&L</p>
              <p className={`font-medium ${position.cashPnl >= 0 ? "text-emerald-500" : "text-red-500"}`}>
                {formatCurrency(position.cashPnl)} ({formatPercent(position.percentPnl)})
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Initial Investment</p>
              <p className="font-medium">{formatCurrency(position.initialValue)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">End Date</p>
              <p className="font-medium">{position.endDate ? position.endDate.slice(0, 10) : "—"}</p>
            </div>
          </div>

          <Separator />

          <MarketPriceChart asset={position.asset} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
