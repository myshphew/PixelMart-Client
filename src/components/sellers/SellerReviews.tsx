import { Skeleton } from "@heroui/react";
import { ReviewNote } from "@/components/reviews/ReviewNote";
import { EmptyState } from "@/components/ui/EmptyState";
import { getReviewsOf } from "@/lib/reviews";
import type { ProductSummary } from "@/types/product";

const gridClass = "grid items-start gap-6 sm:grid-cols-2 sm:gap-8 xl:grid-cols-3";

/** The newest reviews of a seller's products. */
export async function SellerReviews({
  products,
}: {
  products: ProductSummary[];
}) {
  const reviews = await getReviewsOf(products).catch(() => null);

  if (!reviews) {
    return (
      <EmptyState
        title="We couldn’t load this."
        description="This is usually temporary. Please try again soon."
      />
    );
  }

  return (
    <ul className={gridClass}>
      {reviews.map((review, index) => (
        <li key={review.id}>
          <ReviewNote review={review} index={index} />
        </li>
      ))}
    </ul>
  );
}

export function SellerReviewsSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading reviews</span>
      <div aria-hidden className={gridClass}>
        {[1, 2].map((key) => (
          <Skeleton
            key={key}
            className="aspect-5/4 rounded-md sm:aspect-square"
          />
        ))}
      </div>
    </div>
  );
}
