// --- Polymarket API Response Types ---

export interface PublicProfile {
  createdAt: string | null;
  proxyWallet: string | null;
  profileImage: string | null;
  displayUsernamePublic: boolean | null;
  bio: string | null;
  pseudonym: string | null;
  name: string | null;
  xUsername: string | null;
  verifiedBadge: boolean | null;
}

export interface Position {
  proxyWallet: string;
  asset: string;
  conditionId: string;
  size: number;
  avgPrice: number;
  initialValue: number;
  currentValue: number;
  cashPnl: number;
  percentPnl: number;
  totalBought: number;
  realizedPnl: number;
  curPrice: number;
  redeemable: boolean;
  title: string;
  slug: string;
  icon: string | null;
  eventSlug: string;
  outcome: string;
  outcomeIndex: number;
  oppositeOutcome: string;
  endDate: string;
  negativeRisk: boolean;
}

export interface Trade {
  proxyWallet: string;
  side: "BUY" | "SELL";
  asset: string;
  conditionId: string;
  size: number;
  price: number;
  timestamp: number;
  title: string;
  slug: string;
  icon: string | null;
  eventSlug: string;
  outcome: string;
  outcomeIndex: number;
  transactionHash: string;
}

export interface UserValue {
  user: string;
  value: number;
}

export interface MarketPrice {
  t: number;
  p: number;
}

// --- Derived / Local Types ---

export interface TradeJournalEntry {
  tradeId: string;
  tags: string[];
  reasoning: string;
  createdAt: string;
}

export interface WatchlistMarket {
  conditionId: string;
  title: string;
  slug: string;
  addedAt: string;
}
