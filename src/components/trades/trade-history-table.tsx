"use client";

import { useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowUpDown, ChevronLeft, ChevronRight } from "lucide-react";
import { formatCurrency, formatDate } from "@/components/shared/format";
import { cn } from "@/lib/utils";
import type { Trade } from "@/lib/types";

interface TradeHistoryTableProps {
  trades: Trade[];
  onTradeSelect?: (trade: Trade) => void;
}

const PAGE_SIZE = 25;

export function TradeHistoryTable({ trades, onTradeSelect }: TradeHistoryTableProps) {
  const [search, setSearch] = useState("");
  const [sideFilter, setSideFilter] = useState<"all" | "BUY" | "SELL">("all");
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    let result = trades;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((t) => t.title.toLowerCase().includes(q));
    }
    if (sideFilter !== "all") {
      result = result.filter((t) => t.side === sideFilter);
    }
    return result;
  }, [trades, search, sideFilter]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => b.timestamp - a.timestamp);
  }, [filtered]);

  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const paginated = sorted.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <CardTitle className="text-base">Trade History ({filtered.length})</CardTitle>
          <div className="flex gap-2">
            <Input
              placeholder="Search markets..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(0); }}
              className="w-48 h-8 text-sm"
            />
            <Select value={sideFilter} onValueChange={(v: "all" | "BUY" | "SELL") => { setSideFilter(v); setPage(0); }}>
              <SelectTrigger className="w-24 h-8 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="BUY">Buy</SelectItem>
                <SelectItem value="SELL">Sell</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Market</TableHead>
                <TableHead>Side</TableHead>
                <TableHead>Outcome</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-right">Size</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginated.map((t, i) => (
                <TableRow
                  key={`${t.transactionHash}-${i}`}
                  className="cursor-pointer hover:bg-accent/50"
                  onClick={() => onTradeSelect?.(t)}
                >
                  <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                    {formatDate(t.timestamp)}
                  </TableCell>
                  <TableCell className="font-medium max-w-[250px] truncate">
                    {t.title}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={t.side === "BUY" ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {t.side}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">{t.outcome}</TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {t.price.toFixed(3)}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {t.size.toFixed(2)}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm font-medium">
                    {formatCurrency(t.size * t.price)}
                  </TableCell>
                </TableRow>
              ))}
              {paginated.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                    No trades found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        {totalPages > 1 && (
          <div className="flex items-center justify-end gap-2 mt-4">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm text-muted-foreground">
              {page + 1} / {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= totalPages - 1}
              onClick={() => setPage(page + 1)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
