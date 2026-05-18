"use client";

import { useState } from "react";
import { MarketCard } from "@/components/markets/market-card";
import { MarketDetailPanel } from "@/components/markets/market-detail-panel";
import { addToWatchlist } from "@/components/markets/watchlist";
import type { Position } from "@/lib/types";

export function MarketsClientWrapper({ positions }: { positions: Position[] }) {
  const [selectedPosition, setSelectedPosition] = useState<Position | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const handleCardClick = (position: Position) => {
    setSelectedPosition(position);
    setDetailOpen(true);
    addToWatchlist({
      conditionId: position.conditionId,
      title: position.title,
      slug: position.slug,
      addedAt: new Date().toISOString(),
    });
  };

  if (positions.length === 0) {
    return <p className="text-muted-foreground">No active positions to display</p>;
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {positions
          .sort((a, b) => b.currentValue - a.currentValue)
          .map((position) => (
            <MarketCard
              key={position.conditionId + position.outcomeIndex}
              position={position}
              onClick={() => handleCardClick(position)}
            />
          ))}
      </div>
      <MarketDetailPanel
        position={selectedPosition}
        open={detailOpen}
        onOpenChange={setDetailOpen}
      />
    </>
  );
}
