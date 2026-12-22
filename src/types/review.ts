/** A review on its product's page. */
export type ProductReview = {
  id: string;
  reviewerName: string;
  /** Whole number from 1 to 5. */
  rating: number;
  comment: string;
  /** ISO date. */
  createdAt: string;
};

/** A review shown away from its product, so it names the product. */
export type ReviewSummary = {
  id: string;
  reviewerName: string;
  /** Whole number from 1 to 5. */
  rating: number;
  comment: string;
  product: { id: string; name: string };
};

/** What GET /products/:id/reviews returns. */
export type ProductReviewPage = {
  items: ProductReview[];
  total: number;
  page: number;
  totalPages: number;
  limit: number;
  average: number;
  /** How many reviews gave each number of stars. */
  ratingCounts: Record<1 | 2 | 3 | 4 | 5, number>;
};
