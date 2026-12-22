import type { SellerSummary } from "@/types/seller";
import { sampleSellers } from "./sample-sellers";

/**
 * TODO: returns sample data. Replace with GET /sellers/featured once the
 * server has that route.
 */
export async function getFeaturedSellers(): Promise<SellerSummary[]> {
  return sampleSellers;
}
