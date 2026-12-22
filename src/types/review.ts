export type ReviewSummary = {
  id: string;
  reviewerName: string;
  /** Whole number from 1 to 5. */
  rating: number;
  comment: string;
  product: { id: string; name: string };
};
