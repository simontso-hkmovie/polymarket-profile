"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useWallet } from "./wallet-context";

export function WalletInput() {
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const { setWallet } = useWallet();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = address.trim();
    if (!/^0x[a-fA-F0-9]{40}$/.test(clean)) {
      setError("Enter a valid Ethereum address (0x...)");
      return;
    }
    setWallet(clean);
    router.push(`/dashboard?wallet=${clean}`);
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Polymarket Analytics</CardTitle>
          <CardDescription>
            Enter your wallet address to view your trading dashboard
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              placeholder="0x..."
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
                setError("");
              }}
              className="font-mono text-sm"
            />
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full">
              Connect
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
