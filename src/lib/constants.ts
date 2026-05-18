export const GAMMA_API = "https://gamma-api.polymarket.com";
export const DATA_API = "https://data-api.polymarket.com";
export const CLOB_API = "https://clob.polymarket.com";

export const REVALIDATE = {
  profile: 3600,
  positions: 60,
  closedPositions: 300,
  trades: 120,
  value: 60,
  priceHistory: 300,
} as const;
