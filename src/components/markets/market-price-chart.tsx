"use client";

import { useState, useEffect } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import type { MarketPrice } from "@/lib/types";

const chartConfig = {
  price: { label: "Price", color: "var(--chart-1)" },
} satisfies ChartConfig;

const INTERVALS = [
  { label: "1h", value: "1h" },
  { label: "6h", value: "6h" },
  { label: "1d", value: "1d" },
  { label: "1w", value: "1w" },
  { label: "1m", value: "1mo" },
];

interface MarketPriceChartProps {
  asset: string;
  initialData?: MarketPrice[];
}

export function MarketPriceChart({ asset, initialData }: MarketPriceChartProps) {
  const [data, setData] = useState<MarketPrice[]>(initialData || []);
  const [interval, setInterval] = useState("1w");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!initialData) fetchHistory(interval);
  }, []);

  const fetchHistory = async (ival: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/price-history?market=${asset}&interval=${ival}`);
      const json = await res.json();
      setData(json.history || []);
    } catch {
      setData([]);
    }
    setLoading(false);
  };

  const handleIntervalChange = (ival: string) => {
    setInterval(ival);
    fetchHistory(ival);
  };

  const chartData = data.map((p) => ({
    time: new Date(p.t * 1000).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: data.length < 48 ? "2-digit" : undefined,
    }),
    price: (p.p * 100).toFixed(1),
  }));

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Price History</CardTitle>
          <div className="flex gap-1">
            {INTERVALS.map((iv) => (
              <Button
                key={iv.value}
                variant={interval === iv.value ? "default" : "ghost"}
                size="sm"
                className="h-7 text-xs px-2"
                onClick={() => handleIntervalChange(iv.value)}
              >
                {iv.label}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {chartData.length === 0 ? (
          <p className="text-sm text-muted-foreground py-8 text-center">
            {loading ? "Loading..." : "No price data available"}
          </p>
        ) : (
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="priceFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="time" tick={{ fontSize: 11 }} className="text-muted-foreground" />
              <YAxis
                domain={["auto", "auto"]}
                tick={{ fontSize: 11 }}
                className="text-muted-foreground"
                tickFormatter={(v) => `${v}%`}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="price"
                stroke="var(--chart-1)"
                fill="url(#priceFill)"
                strokeWidth={2}
              />
            </AreaChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
}
