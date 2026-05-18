import { RefreshButton } from "./refresh-button";
import { ThemeToggle } from "./theme-toggle";
import { MobileNav } from "./mobile-nav";
import { truncateAddress } from "@/components/shared/format";
import type { PublicProfile } from "@/lib/types";

interface HeaderProps {
  wallet: string;
  profile: PublicProfile | null;
  totalValue: number;
}

export function Header({ wallet, profile, totalValue }: HeaderProps) {
  const displayName = profile?.name || profile?.pseudonym || truncateAddress(wallet);

  return (
    <header className="flex h-14 items-center justify-between border-b px-4">
      <div className="flex items-center gap-3">
        <MobileNav wallet={wallet} />
        <div className="flex items-center gap-2">
          <span className="font-medium">{displayName}</span>
          <span className="hidden sm:inline text-sm text-muted-foreground font-mono">
            {truncateAddress(wallet)}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium mr-2">
          ${totalValue.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </span>
        <RefreshButton />
        <ThemeToggle />
      </div>
    </header>
  );
}
