import type {
  ProductReview,
  ProductReviewPage,
  ReviewSummary,
} from "@/types/review";
import { getSampleProductReviews, sampleReviews } from "./sample-reviews";

/*
 * TODO: these return placeholder data. Replace each one with its API route
 * once the server has it.
 */

const PAGE_SIZE = 5;

/** GET /reviews/latest */
export async function getLatestReviews(): Promise<ReviewSummary[]> {
  return sampleReviews;
}

/** GET /products/:id/reviews?page=<page> */
export async function getProductReviews(
  productId: string,
  requestedPage: number,
): Promise<ProductReviewPage> {
  const reviews = getSampleProductReviews(productId);
  const totalPages = Math.max(1, Math.ceil(reviews.length / PAGE_SIZE));
  const page = Math.min(requestedPage, totalPages);

  return {
    items: reviews.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    total: reviews.length,
    page,
    totalPages,
    limit: PAGE_SIZE,
    ...summarise(reviews),
  };
}

function summarise(reviews: ProductReview[]) {
  const ratingCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let sum = 0;
  for (const { rating } of reviews) {
    ratingCounts[rating as keyof typeof ratingCounts] += 1;
    sum += rating;
  }
  return { average: reviews.length ? sum / reviews.length : 0, ratingCounts };
}
