import { cache } from "react";
import type { SellerProfile, SellerSummary } from "@/types/seller";
import { getPublic } from "./public-api";

export async function getFeaturedSellers(): Promise<SellerSummary[]> {
  return (await getPublic<SellerSummary[]>("/sellers/featured")) ?? [];
}

/**
 * Undefined when there is no such seller. Cached per request, as the page and
 * its metadata both need it.
 */
export const getSeller = cache((id: string) =>
  getPublic<SellerProfile>(`/sellers/${encodeURIComponent(id)}`),
);
