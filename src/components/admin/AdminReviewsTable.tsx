"use client";

import { Button } from "@heroui/react";
import { useState } from "react";
import { DataTable } from "@/components/dashboard/DataTable";
import { FilterSelect } from "@/components/dashboard/FilterSelect";
import { StatusChip } from "@/components/dashboard/StatusChip";
import { RatingStars } from "@/components/reviews/RatingStars";
import { usePagedList } from "@/hooks/usePagedList";
import { formatLocalDate } from "@/lib/format";
import { ratingOptions } from "@/lib/ratings";
import type { AdminReviewRow } from "@/types/review";
import { ReviewDetailsDialog } from "./ReviewDetailsDialog";

export function AdminReviewsTable() {
  const { query, filters, setFilter, setPage } = usePagedList<AdminReviewRow>(
    "admin",
    "/reviews",
    { status: undefined, rating: undefined },
  );
  const [selected, setSelected] = useState<AdminReviewRow>();

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-4">
        <FilterSelect
          label="Status"
          value={filters.status}
          onChange={(status) => setFilter("status", status)}
          options={[
            { value: "published", label: "Published" },
            { value: "removed", label: "Removed" },
          ]}
        />
        <FilterSelect
          label="Rating"
          value={filters.rating}
          onChange={(rating) => setFilter("rating", rating)}
          options={ratingOptions}
        />
      </div>

      <DataTable
        label="Reviews"
        query={query}
        getId={({ id }) => id}
        onOpen={setSelected}
        emptyTitle={
          filters.status || filters.rating
            ? "No reviews match"
            : "No reviews yet"
        }
        onPageChange={setPage}
        columns={[
          {
            label: "Reviewer",
            render: ({ reviewer }) => (
              <span className="font-semibold">{reviewer.name}</span>
            ),
          },
          {
            label: "Product",
            render: ({ productName }) => (
              <span className="line-clamp-2 max-w-48 min-w-32">
                {productName}
              </span>
            ),
          },
          {
            label: "Rating",
            render: ({ rating }) => <RatingStars rating={rating} />,
          },
          {
            label: "Comment",
            render: ({ comment }) => (
              <span className="line-clamp-2 max-w-64 min-w-48 wrap-anywhere">
                {comment}
              </span>
            ),
          },
          {
            label: "Status",
            render: (review) => <StatusChip status={statusOf(review)} />,
          },
          {
            label: "Date",
            render: ({ createdAt }) => (
              <span className="whitespace-nowrap">
                {formatLocalDate(createdAt)}
              </span>
            ),
          },
          {
            label: "Actions",
            render: (review) => (
              <Button
                size="sm"
                variant="outline"
                aria-label={`View ${review.reviewer.name}’s review of ${review.productName}`}
                onPress={() => setSelected(review)}
              >
                View
              </Button>
            ),
          },
        ]}
      />

      {selected && (
        <ReviewDetailsDialog
          review={selected}
          onClose={() => setSelected(undefined)}
        />
      )}
    </>
  );
}

const statusOf = ({ removalReason }: AdminReviewRow) =>
  removalReason === null ? "published" : "removed";
