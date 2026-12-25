"use client";

import { Button, Skeleton } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { FilterSelect } from "@/components/dashboard/FilterSelect";
import { PageControls } from "@/components/dashboard/PageControls";
import { cardCornerClass, cardListClass } from "@/components/dashboard/styles";
import { RatingStars } from "@/components/reviews/RatingStars";
import { EmptyState } from "@/components/ui/EmptyState";
import { usePagedList } from "@/hooks/usePagedList";
import { api } from "@/lib/api";
import { formatLocalDate } from "@/lib/format";
import { ratingOptions } from "@/lib/ratings";
import type { SellerReview } from "@/types/review";

/** Read-only: only buyers can change what they wrote. */
export function SellerReviews() {
  const { query, filters, setFilter, setPage } = usePagedList<SellerReview>(
    "seller",
    "/reviews/seller",
    { productId: undefined, rating: undefined },
  );
  const { data: products = [] } = useQuery({
    queryKey: ["seller", "reviewed-products"],
    queryFn: () =>
      api<{ id: string; name: string }[]>("/reviews/seller/products"),
  });

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-4">
        <FilterSelect
          label="Product"
          value={filters.productId}
          onChange={(id) => setFilter("productId", id)}
          options={products.map(({ id, name }) => ({ value: id, label: name }))}
          className="sm:w-72"
        />
        <FilterSelect
          label="Rating"
          value={filters.rating}
          onChange={(rating) => setFilter("rating", rating)}
          options={ratingOptions}
        />
      </div>
      <ReviewList
        query={query}
        isFiltered={Boolean(filters.productId || filters.rating)}
        onPageChange={setPage}
      />
    </>
  );
}

type ReviewListProps = {
  query: ReturnType<typeof usePagedList<SellerReview>>["query"];
  isFiltered: boolean;
  onPageChange: (page: number) => void;
};

function ReviewList({ query, isFiltered, onPageChange }: ReviewListProps) {
  const { data, error, isPlaceholderData, refetch } = query;

  if (!data) {
    if (!error) return <Skeleton className={`h-80 ${cardCornerClass}`} />;
    return (
      <EmptyState
        title="We couldn’t load your reviews"
        description={error.message}
        action={<Button onPress={() => refetch()}>Try again</Button>}
      />
    );
  }

  if (data.items.length === 0) {
    return isFiltered ? (
      <EmptyState
        title="No reviews match"
        description="Try another product or rating."
      />
    ) : (
      <EmptyState
        title="No reviews yet"
        description="Buyers can review a product once they have bought it."
      />
    );
  }

  return (
    <div className={isPlaceholderData ? "opacity-60" : undefined}>
      <ul className={`divide-y divide-border ${cardListClass}`}>
        {data.items.map(
          ({ id, product, rating, comment, reviewerName, createdAt }) => (
            <li key={id} className="py-5">
              <p className="leading-snug font-semibold text-pretty wrap-anywhere">
                <Link
                  href={`/dashboard/seller/products/${product.id}`}
                  className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-focus"
                >
                  {product.name}
                </Link>
              </p>
              <div className="mt-1.5">
                <RatingStars rating={rating} />
              </div>
              <p className="mt-3 max-w-prose text-pretty whitespace-pre-line wrap-anywhere">
                {comment}
              </p>
              <p className="mt-3 text-sm wrap-anywhere text-muted">
                {reviewerName}, {formatLocalDate(createdAt)}
              </p>
            </li>
          ),
        )}
      </ul>
      <PageControls data={data} onPageChange={onPageChange} />
    </div>
  );
}
