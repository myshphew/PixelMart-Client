"use client";

import { Button, Skeleton } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { ReviewButton } from "@/components/reviews/ReviewButton";
import { EmptyState } from "@/components/ui/EmptyState";
import { api } from "@/lib/api";
import { formatLocalDate } from "@/lib/format";
import type { ProductToReview } from "@/types/review";

/** Products this buyer paid for and hasn't reviewed. */
export function ReviewsToWrite() {
  const { data, error, refetch } = useQuery({
    queryKey: ["buyer", "reviews", "eligible"],
    queryFn: () => api<ProductToReview[]>("/reviews/eligible"),
  });

  if (!data) {
    if (!error) return <Skeleton className="h-60 rounded-xl" />;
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
    <ul className="divide-y divide-border rounded-xl border border-border bg-surface px-5 sm:px-6">
      {data.map(({ productId, name, thumbnail, sellerName, purchasedAt }) => (
        <li key={productId} className="flex flex-wrap items-center gap-4 py-5">
          <Image
            src={thumbnail}
            alt=""
            width={96}
            height={72}
            className="aspect-4/3 w-20 shrink-0 rounded-lg bg-default object-cover"
          />
          <div className="min-w-40 flex-1">
            <p className="text-sm font-semibold wrap-anywhere">{name}</p>
            <p className="mt-1 text-sm text-muted">
              by {sellerName}, bought {formatLocalDate(purchasedAt)}
            </p>
          </div>
          <ReviewButton
            product={{ id: productId, name }}
            variant="primary"
            size="sm"
          />
        </li>
      ))}
    </ul>
  );
}
