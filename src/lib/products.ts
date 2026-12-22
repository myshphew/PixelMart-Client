import type { ProductSummary } from "@/types/product";
import { sampleProducts } from "./sample-products";

/*
 * TODO: these return sample data. Replace each one with its API route once
 * the server has it. Nothing else on the page needs to change.
 */

/** GET /products/featured */
export async function getFeaturedProducts(): Promise<ProductSummary[]> {
  return sampleProducts.slice(0, 6);
}

/** GET /products/trending: approved products with the most sales. */
export async function getTrendingProducts(): Promise<ProductSummary[]> {
  // The samples have no sales figures, so review counts stand in for them.
  return [...sampleProducts]
    .sort((a, b) => b.ratingCount - a.ratingCount)
    .slice(0, 6);
}

/** GET /products?sort=newest&limit=6 */
export async function getNewestProducts(): Promise<ProductSummary[]> {
  return sampleProducts.slice(-6).reverse();
}
