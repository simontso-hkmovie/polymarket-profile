import { getPositions } from "@/lib/api-client";
import { MarketsClientWrapper } from "./markets-client-wrapper";

interface MarketsPageProps {
  searchParams: Promise<{ wallet?: string }>;
}

export default async function MarketsPage({ searchParams }: MarketsPageProps) {
  const { wallet } = await searchParams;
  if (!wallet) return null;

  const positions = await getPositions(wallet);

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">Market Insights</h2>
      <MarketsClientWrapper positions={positions} />
    </div>
  );
}
