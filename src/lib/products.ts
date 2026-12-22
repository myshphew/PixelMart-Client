import type { ProductSummary } from "@/types/product";
import { sampleProducts } from "./sample-products";

/**
 * TODO: replace the sample data with GET /products/featured once the server
 * has that route. Nothing else on the page needs to change.
 */
export async function getFeaturedProducts(): Promise<ProductSummary[]> {
  return sampleProducts;
}
