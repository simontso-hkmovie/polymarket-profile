"use client";

import { useWallet } from "@/components/wallet/wallet-context";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { PublicProfile } from "@/lib/types";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const { wallet } = useWallet();
  const searchParams = useSearchParams();
  const address = wallet || searchParams.get("wallet");
  const [profile, setProfile] = useState<PublicProfile | null>(null);
  const [totalValue, setTotalValue] = useState(0);

  useEffect(() => {
    if (!address) return;
    fetch(`/api/profile?wallet=${address}`)
      .then((res) => res.json())
      .then((data) => {
        setProfile(data.profile);
        setTotalValue(data.totalValue);
      })
      .catch(() => {});
  }, [address]);

  if (!address) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">No wallet address provided</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar wallet={address} />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header wallet={address} profile={profile} totalValue={totalValue} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {children}
        </main>
      </div>
    </div>
  );
}
