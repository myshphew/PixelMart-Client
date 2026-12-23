import type { Buyer } from "./order";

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

/** A row of GET /reviews/seller */
export type SellerReview = ReviewSummary & {
  /** ISO date. */
  createdAt: string;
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

/** What a buyer can change about their review. */
export type OwnReview = { id: string; rating: number; comment: string };

/** A row of GET /reviews/me */
export type MyReview = OwnReview & {
  createdAt: string;
  /** Set when an admin removed the review. */
  removalReason: string | null;
  product: { id: string; name: string; thumbnail: string | null };
};

/** A row of GET /reviews/eligible */
export type ProductToReview = {
  productId: string;
  name: string;
  thumbnail: string;
  sellerName: string;
  purchasedAt: string;
};

export type ReviewStatus = "published" | "removed";

/** A row of GET /reviews (admin) */
export type AdminReviewRow = OwnReview & {
  reviewer: Buyer;
  productName: string;
  createdAt: string;
  /** Set when an admin removed the review. */
  removalReason: string | null;
};
