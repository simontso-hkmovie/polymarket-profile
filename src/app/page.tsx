"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useWallet } from "@/components/wallet/wallet-context";
import { WalletInput } from "@/components/wallet/wallet-input";

export default function Home() {
  const { wallet } = useWallet();
  const router = useRouter();

  useEffect(() => {
    if (wallet) {
      router.replace(`/dashboard?wallet=${wallet}`);
    }
  }, [wallet, router]);

  if (wallet) return null;

  return <WalletInput />;
}
