import type { ProductReview, ReviewSummary } from "@/types/review";
import { sampleProducts } from "./sample-products";

/** Placeholders, worded so nobody mistakes them for real customers. */
export const sampleReviews: ReviewSummary[] = [
  {
    id: "sample-review-1",
    reviewerName: "Sample buyer 1",
    rating: 5,
    comment:
      "Placeholder review. A verified buyer’s comment about this product will appear here, usually two or three sentences long like this one.",
    product: { id: "sample-1", name: "Ledger: Finance Dashboard UI Kit for Figma" },
  },
  {
    id: "sample-review-2",
    reviewerName: "Sample buyer 2",
    rating: 5,
    comment: "Placeholder review. Some comments will be short.",
    product: { id: "sample-2", name: "Halden Serif" },
  },
  {
    id: "sample-review-3",
    reviewerName: "Sample buyer 3",
    rating: 4,
    comment:
      "Placeholder review. This one has four stars, to show how a lower rating looks.",
    product: { id: "sample-8", name: "Slate Pitch Deck Template" },
  },
  {
    id: "sample-review-4",
    reviewerName: "Sample buyer 4",
    rating: 5,
    comment:
      "Placeholder review. Replace these with real comments from the reviews API before the site goes public.",
    product: { id: "sample-6", name: "Quiet Hours: Ambient Loops" },
  },
];

const DAY = 86_400_000;

/** Placeholder reviews that add up to the product's rating and count. */
export function getSampleProductReviews(productId: string): ProductReview[] {
  const product = sampleProducts.find(({ id }) => id === productId);
  if (!product) return [];

  const { ratingAverage, ratingCount } = product;
  const lower = Math.floor(ratingAverage);
  const higherCount = Math.round((ratingAverage - lower) * ratingCount);
  const newest = Date.parse("2026-12-22");

  return Array.from({ length: ratingCount }, (_, index) => ({
    id: `${productId}-review-${index + 1}`,
    reviewerName: `Sample buyer ${index + 1}`,
    rating: index < higherCount ? lower + 1 : lower,
    comment:
      index % 3 === 1
        ? "Placeholder review. Some comments will be short."
        : "Placeholder review. A verified buyer’s comment about this product will appear here, usually two or three sentences long.",
    createdAt: new Date(newest - index * DAY).toISOString(),
  }));
}
