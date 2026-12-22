import type { ProductReviewPage, ReviewSummary } from "@/types/review";
import { getPublic } from "./public-api";

export async function getLatestReviews(): Promise<ReviewSummary[]> {
  return (await getPublic<ReviewSummary[]>("/reviews/latest")) ?? [];
}

/** Undefined when the product left the shop. */
export function getProductReviews(productId: string, page: number) {
  return getPublic<ProductReviewPage>(
    `/products/${productId}/reviews?page=${page}`,
  );
}
