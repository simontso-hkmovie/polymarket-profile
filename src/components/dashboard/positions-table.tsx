"use client";

import { useState } from "react";
import Link from "next/link";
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
import { ArrowUpDown } from "lucide-react";
import type { Position } from "@/lib/types";
import { formatCurrency, formatPercent } from "@/components/shared/format";
import { cn } from "@/lib/utils";

type SortKey = "title" | "currentValue" | "cashPnl" | "percentPnl";

interface PositionsTableProps {
  positions: Position[];
  wallet: string;
}

export function PositionsTable({ positions, wallet }: PositionsTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>("currentValue");
  const [sortAsc, setSortAsc] = useState(false);

  const sorted = [...positions].sort((a, b) => {
    const mul = sortAsc ? 1 : -1;
    if (sortKey === "title") return mul * a.title.localeCompare(b.title);
    return mul * ((a[sortKey] as number) - (b[sortKey] as number));
  });

  const toggleSort = (key: SortKey) => {
    if (key === sortKey) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(false); }
  };

  const SortButton = ({ k, label }: { k: SortKey; label: string }) => (
    <Button variant="ghost" size="sm" className="-ml-3 h-8" onClick={() => toggleSort(k)}>
      {label}
      <ArrowUpDown className="ml-1 h-3 w-3" />
    </Button>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">
          Active Positions ({positions.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead><SortButton k="title" label="Market" /></TableHead>
                <TableHead>Outcome</TableHead>
                <TableHead className="text-right">Size</TableHead>
                <TableHead className="text-right">Avg Price</TableHead>
                <TableHead className="text-right">Cur Price</TableHead>
                <TableHead className="text-right">
                  <SortButton k="currentValue" label="Value" />
                </TableHead>
                <TableHead className="text-right">
                  <SortButton k="cashPnl" label="P&L" />
                </TableHead>
                <TableHead className="text-right">
                  <SortButton k="percentPnl" label="P&L %" />
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sorted.map((p) => (
                <TableRow key={p.conditionId + p.outcomeIndex}>
                  <TableCell className="font-medium max-w-[250px] truncate">
                    <Link
                      href={`/dashboard/markets?wallet=${wallet}&conditionId=${p.conditionId}`}
                      className="hover:underline"
                    >
                      {p.title}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Badge variant={p.outcome === "Yes" ? "default" : "secondary"}>
                      {p.outcome}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {p.size.toFixed(2)}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {p.avgPrice.toFixed(3)}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {p.curPrice.toFixed(3)}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {formatCurrency(p.currentValue)}
                  </TableCell>
                  <TableCell
                    className={cn(
                      "text-right font-mono text-sm font-medium",
                      p.cashPnl >= 0 ? "text-emerald-500" : "text-red-500"
                    )}
                  >
                    {formatCurrency(p.cashPnl)}
                  </TableCell>
                  <TableCell
                    className={cn(
                      "text-right font-mono text-sm font-medium",
                      p.percentPnl >= 0 ? "text-emerald-500" : "text-red-500"
                    )}
                  >
                    {formatPercent(p.percentPnl)}
                  </TableCell>
                </TableRow>
              ))}
              {sorted.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="text-center text-muted-foreground py-8">
                    No active positions
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
