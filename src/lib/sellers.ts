import { cache } from "react";
import type { SellerProfile, SellerSummary } from "@/types/seller";
import { sampleProducts } from "./sample-products";
import { sampleSellers } from "./sample-sellers";

/*
 * TODO: these return sample data. Replace each one with its API route once
 * the server has it. Nothing else on the pages needs to change.
 */

/** GET /sellers/featured */
export async function getFeaturedSellers(): Promise<SellerSummary[]> {
  return sampleSellers;
}

/**
 * GET /sellers/:id. Undefined when there is no such seller. Cached per
 * request, as the page and its metadata both need it.
 */
export const getSeller = cache(
  async (id: string): Promise<SellerProfile | undefined> => {
    const seller = sampleSellers.find((seller) => seller.id === id);
    if (!seller) return undefined;

    const products = sampleProducts.filter(
      ({ sellerName }) => sellerName === seller.name,
    );
    const ratingCount = products.reduce((sum, p) => sum + p.ratingCount, 0);
    const ratingSum = products.reduce(
      (sum, p) => sum + p.ratingAverage * p.ratingCount,
      0,
    );

    return {
      ...seller,
      bio: "This is sample text. The seller’s own introduction will appear here.",
      ratingAverage: ratingCount ? ratingSum / ratingCount : 0,
      ratingCount,
    };
  },
);
