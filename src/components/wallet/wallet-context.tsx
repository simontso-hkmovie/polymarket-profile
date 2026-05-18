"use client";

import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "polymarket-wallet";

interface WalletContextType {
  wallet: string | null;
  setWallet: (wallet: string | null) => void;
}

const WalletContext = createContext<WalletContextType>({
  wallet: null,
  setWallet: () => {},
});

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [wallet, setWalletState] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setWalletState(stored);
    } catch {}
  }, []);

  const setWallet = (w: string | null) => {
    setWalletState(w);
    try {
      if (w) localStorage.setItem(STORAGE_KEY, w);
      else localStorage.removeItem(STORAGE_KEY);
    } catch {}
  };

  if (!mounted) return null;

  return (
    <WalletContext.Provider value={{ wallet, setWallet }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  return useContext(WalletContext);
}
