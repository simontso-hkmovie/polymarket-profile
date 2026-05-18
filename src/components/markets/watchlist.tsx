"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";
import type { WatchlistMarket } from "@/lib/types";

const STORAGE_KEY = "polymarket-watchlist";

function loadWatchlist(): WatchlistMarket[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveWatchlist(list: WatchlistMarket[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {}
}

interface WatchlistProps {
  onAddFromPosition?: (conditionId: string, title: string, slug: string) => void;
}

export function Watchlist({}: WatchlistProps) {
  const [watchlist, setWatchlist] = useState<WatchlistMarket[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setWatchlist(loadWatchlist());
    setMounted(true);
  }, []);

  const remove = (conditionId: string) => {
    const updated = watchlist.filter((m) => m.conditionId !== conditionId);
    setWatchlist(updated);
    saveWatchlist(updated);
  };

  if (!mounted) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Watchlist</CardTitle>
      </CardHeader>
      <CardContent>
        {watchlist.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Click on a market card to track it here
          </p>
        ) : (
          <div className="space-y-2">
            {watchlist.map((m) => (
              <div key={m.conditionId} className="flex items-center justify-between text-sm">
                <span className="truncate max-w-[250px]">{m.title}</span>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => remove(m.conditionId)}>
                  <X className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function addToWatchlist(market: WatchlistMarket) {
  const list = loadWatchlist();
  if (list.some((m) => m.conditionId === market.conditionId)) return;
  list.push(market);
  saveWatchlist(list);
}
