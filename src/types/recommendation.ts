import type { ProductSummary } from "./product";

export type Recommendation = {
  product: ProductSummary;
  /** One short sentence on why this product fits. */
  reason: string;
};
