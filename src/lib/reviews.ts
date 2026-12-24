import type { ProductSummary } from "@/types/product";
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

/** Each product needs its own request. */
const MAX_REVIEWED_PRODUCTS = 6;
const REVIEW_COUNT = 4;

/** The newest reviews across the products that were reviewed most. */
export async function getReviewsOf(
  products: ProductSummary[],
): Promise<ReviewSummary[]> {
  const reviewed = products
    .filter(({ ratingCount }) => ratingCount > 0)
    .sort((a, b) => b.ratingCount - a.ratingCount)
    .slice(0, MAX_REVIEWED_PRODUCTS);

  const reviews = await Promise.all(
    reviewed.map(async ({ id, name }) => {
      const page = await getProductReviews(id, 1);
      return (page?.items ?? []).map((review) => ({
        ...review,
        product: { id, name },
      }));
    }),
  );

  return reviews
    .flat()
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, REVIEW_COUNT);
}
