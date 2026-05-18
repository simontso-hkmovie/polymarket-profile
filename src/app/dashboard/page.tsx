import { getPositions, getClosedPositions, getTrades, getTotalValue } from "@/lib/api-client";
import { calculateTotalPnl, calculateWinRate } from "@/lib/calculations";
import { PortfolioSummary } from "@/components/dashboard/portfolio-summary";
import { PnlChart } from "@/components/dashboard/pnl-chart";
import { VolumeChart } from "@/components/dashboard/volume-chart";
import { ValueDistribution } from "@/components/dashboard/value-distribution";
import { PositionsTable } from "@/components/dashboard/positions-table";
import { ClosedPositionsTable } from "@/components/dashboard/closed-positions-table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface DashboardPageProps {
  searchParams: Promise<{ wallet?: string }>;
}

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const { wallet } = await searchParams;
  if (!wallet) return null;

  const [positions, closedPositions, trades, totalValue] = await Promise.all([
    getPositions(wallet),
    getClosedPositions(wallet),
    getTrades(wallet, 500),
    getTotalValue(wallet),
  ]);

  const totalPnl = calculateTotalPnl(positions);
  const winRate = calculateWinRate(closedPositions);

  return (
    <div className="space-y-6">
      <PortfolioSummary
        totalValue={totalValue}
        totalPnl={totalPnl}
        activePositions={positions.length}
        winRate={winRate}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <PnlChart closedPositions={closedPositions} />
        <VolumeChart trades={trades} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PositionsTable positions={positions} wallet={wallet} />
        </div>
        <ValueDistribution positions={positions} />
      </div>

      <Tabs defaultValue="closed">
        <TabsList>
          <TabsTrigger value="closed">Closed Positions ({closedPositions.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="closed">
          <ClosedPositionsTable positions={closedPositions} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
