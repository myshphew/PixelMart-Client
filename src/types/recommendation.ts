import type { ProductSummary } from "./product";

/** POST /ai/recommend */
export type Recommendations = {
  /** False when the AI was unavailable and only words were matched. */
  isAi: boolean;
  items: {
    product: ProductSummary;
    /** One short sentence on why it fits. Null without the AI. */
    reason: string | null;
  }[];
};
