"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Line, LineChart, ResponsiveContainer } from "recharts";
import type { Position, MarketPrice } from "@/lib/types";

interface MarketCardProps {
  position: Position;
  priceHistory?: MarketPrice[];
  onClick?: () => void;
}

export function MarketCard({ position, priceHistory, onClick }: MarketCardProps) {
  const chartData = (priceHistory || []).map((p) => ({
    time: p.t,
    price: p.p,
  }));

  const latestPrice = position.curPrice * 100;
  const isPositive = position.cashPnl >= 0;

  return (
    <Card
      className="cursor-pointer hover:border-primary/50 transition-colors"
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium line-clamp-2 leading-tight">
          {position.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mb-2">
          <div>
            <span className="text-2xl font-bold">{latestPrice.toFixed(1)}%</span>
            <span className={`ml-2 text-sm font-medium ${isPositive ? "text-emerald-500" : "text-red-500"}`}>
              {isPositive ? "+" : ""}{(position.percentPnl).toFixed(1)}%
            </span>
          </div>
          <Badge variant={position.outcome === "Yes" ? "default" : "secondary"}>
            {position.outcome}
          </Badge>
        </div>
        {chartData.length > 1 && (
          <div className="h-[60px] -mx-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <Line
                  type="monotone"
                  dataKey="price"
                  stroke={isPositive ? "#10b981" : "#ef4444"}
                  strokeWidth={1.5}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
