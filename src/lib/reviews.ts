import type { ReviewSummary } from "@/types/review";
import { sampleReviews } from "./sample-reviews";

/**
 * TODO: returns placeholder data. Replace with GET /reviews/latest once the
 * server has that route.
 */
export async function getLatestReviews(): Promise<ReviewSummary[]> {
  return sampleReviews;
}
