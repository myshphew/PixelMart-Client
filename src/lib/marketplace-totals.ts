import { cacheLife } from "next/cache";
import { API_URL } from "./api-url";

export type MarketplaceTotals = {
  products: number;
  sellers: number;
  buyers: number;
};

/** GET /stats/public, kept for a minute. Throws if the API can't answer. */
export async function getMarketplaceTotals(): Promise<MarketplaceTotals> {
  "use cache";
  cacheLife("minutes");

  const response = await fetch(`${API_URL}/stats/public`, {
    signal: AbortSignal.timeout(5_000),
  });
  if (!response.ok) throw new Error(`Totals: ${response.status}`);
  return response.json();
}
