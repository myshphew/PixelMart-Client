import { Skeleton } from "@heroui/react";
import { EmptyState } from "@/components/ui/EmptyState";
import { Pagination } from "@/components/ui/Pagination";
import { formatDate } from "@/lib/format";
import { getProductReviews } from "@/lib/reviews";
import type { ProductReview } from "@/types/review";
import { RatingStars } from "./RatingStars";
import { RatingSummary } from "./RatingSummary";

const layoutClass = "grid items-start gap-10 lg:grid-cols-[18rem_1fr] lg:gap-16";

type ProductReviewsProps = {
  productId: string;
  page: number;
  /** ID of the element to scroll to when the page changes. */
  scrollTargetId: string;
};

export async function ProductReviews({
  productId,
  page: requestedPage,
  scrollTargetId,
}: ProductReviewsProps) {
  const reviews = await getProductReviews(productId, requestedPage);

  if (!reviews || reviews.total === 0) {
    return (
      <EmptyState
        title="No reviews yet."
        description="Reviews from people who bought this will appear here."
      />
    );
  }

  return (
    <div className={layoutClass}>
      <RatingSummary {...reviews} />
      <div>
        <ul className="divide-y divide-border">
          {reviews.items.map((review) => (
            <ReviewItem key={review.id} review={review} />
          ))}
        </ul>
        <Pagination
          pathname={`/products/${productId}`}
          pageParam="reviews"
          page={reviews.page}
          totalPages={reviews.totalPages}
          scrollTargetId={scrollTargetId}
        />
      </div>
    </div>
  );
}

function ReviewItem({ review }: { review: ProductReview }) {
  return (
    <li className="py-6 first:pt-0">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <RatingStars rating={review.rating} />
        <time dateTime={review.createdAt} className="text-sm text-muted">
          {formatDate(review.createdAt)}
        </time>
      </div>
      <p className="mt-3 leading-relaxed text-pretty whitespace-pre-line wrap-anywhere">
        {review.comment}
      </p>
      <p className="mt-3 text-sm font-semibold wrap-anywhere">
        {review.reviewerName}
      </p>
    </li>
  );
}

export function ProductReviewsSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading reviews</span>
      <div aria-hidden className={layoutClass}>
        <Skeleton className="h-48 rounded-xl" />
        <div className="space-y-6">
          {[1, 2, 3].map((key) => (
            <Skeleton key={key} className="h-24 rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
