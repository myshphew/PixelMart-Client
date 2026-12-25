"use client";

import { Button, Skeleton } from "@heroui/react";
import { cardCornerClass, cardListClass } from "@/components/dashboard/styles";
import { RowPicture } from "@/components/products/RowPicture";
import { ReviewButton } from "@/components/reviews/ReviewButton";
import { EmptyState } from "@/components/ui/EmptyState";
import { useProductsToReview } from "@/hooks/useProductsToReview";
import { formatLocalDate } from "@/lib/format";

/** Products this buyer paid for and hasn't reviewed. */
export function ReviewsToWrite() {
  const { data, error, refetch } = useProductsToReview();

  if (!data) {
    if (!error) return <Skeleton className={`h-60 ${cardCornerClass}`} />;
    return (
      <EmptyState
        title="We couldn’t load this"
        description={error.message}
        action={<Button onPress={() => refetch()}>Try again</Button>}
      />
    );
  }

  if (data.length === 0) {
    return (
      <EmptyState
        title="Nothing to review"
        description="Products you buy appear here until you review them."
      />
    );
  }

  return (
    <ul className={`divide-y divide-border ${cardListClass}`}>
      {data.map(({ productId, name, thumbnail, sellerName, purchasedAt }) => (
        <li
          key={productId}
          className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 py-5 sm:grid-cols-[auto_1fr_auto]"
        >
          <RowPicture isLarge src={thumbnail} />
          <div>
            <p className="leading-snug font-semibold wrap-anywhere">{name}</p>
            <p className="mt-1 text-sm text-muted">by {sellerName}</p>
            <p className="mt-1 text-sm text-muted">
              Bought {formatLocalDate(purchasedAt)}
            </p>
          </div>
          <ReviewButton
            product={{ id: productId, name }}
            variant="primary"
            className="max-sm:col-span-2 max-sm:mt-1 max-sm:w-full"
          />
        </li>
      ))}
    </ul>
  );
}
