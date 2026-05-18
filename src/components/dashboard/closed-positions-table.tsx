"use client";

import { useState } from "react";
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

type SortKey = "title" | "realizedPnl" | "endDate";

interface ClosedPositionsTableProps {
  positions: Position[];
}

export function ClosedPositionsTable({ positions }: ClosedPositionsTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>("realizedPnl");
  const [sortAsc, setSortAsc] = useState(false);

  const sorted = [...positions].sort((a, b) => {
    const mul = sortAsc ? 1 : -1;
    if (sortKey === "title") return mul * a.title.localeCompare(b.title);
    if (sortKey === "endDate") return mul * a.endDate.localeCompare(b.endDate);
    return mul * (a.realizedPnl - b.realizedPnl);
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
          Closed Positions ({positions.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead><SortButton k="title" label="Market" /></TableHead>
                <TableHead>Outcome</TableHead>
                <TableHead className="text-right">Invested</TableHead>
                <TableHead className="text-right">
                  <SortButton k="realizedPnl" label="Result" />
                </TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">
                  <SortButton k="endDate" label="Ended" />
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sorted.map((p) => (
                <TableRow key={p.conditionId + p.outcomeIndex}>
                  <TableCell className="font-medium max-w-[300px] truncate">
                    {p.title}
                  </TableCell>
                  <TableCell>
                    <Badge variant={p.outcome === "Yes" ? "default" : "secondary"}>
                      {p.outcome}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {formatCurrency(p.initialValue)}
                  </TableCell>
                  <TableCell
                    className={cn(
                      "text-right font-mono text-sm font-medium",
                      p.realizedPnl >= 0 ? "text-emerald-500" : "text-red-500"
                    )}
                  >
                    {formatCurrency(p.realizedPnl)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={p.realizedPnl >= 0 ? "default" : "destructive"}
                      className="text-xs"
                    >
                      {p.realizedPnl >= 0 ? "Won" : "Lost"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right text-sm text-muted-foreground">
                    {p.endDate ? p.endDate.slice(0, 10) : "—"}
                  </TableCell>
                </TableRow>
              ))}
              {sorted.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                    No closed positions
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
