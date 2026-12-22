"use client";

import { Button, Skeleton, toast } from "@heroui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { FormMessage } from "@/components/auth/FormMessage";
import { RatingStars } from "@/components/reviews/RatingStars";
import { ReviewButton } from "@/components/reviews/ReviewButton";
import { Dialog } from "@/components/ui/Dialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { usePagedList } from "@/hooks/usePagedList";
import { api } from "@/lib/api";
import { formatLocalDate } from "@/lib/format";
import type { MyReview } from "@/types/review";

export function MyReviews() {
  const { query, setPage } = usePagedList<MyReview>("buyer", "/reviews/me");
  const { data, error, refetch } = query;
  const [deleting, setDeleting] = useState<MyReview>();

  if (!data) {
    if (!error) return <Skeleton className="h-60 rounded-xl" />;
    return (
      <EmptyState
        title="We couldn’t load your reviews"
        description={error.message}
        action={<Button onPress={() => refetch()}>Try again</Button>}
      />
    );
  }

  if (data.total === 0) {
    return (
      <EmptyState
        title="You haven’t written a review yet"
        description="Your reviews help other buyers choose."
      />
    );
  }

  const { items, page, totalPages } = data;

  return (
    <>
      <ul className="divide-y divide-border rounded-xl border border-border bg-surface px-5 sm:px-6">
        {items.map((review) => (
          <li key={review.id} className="py-5">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <p className="font-semibold wrap-anywhere">
                {review.product.name}
              </p>
              <p className="text-sm text-muted">
                {formatLocalDate(review.createdAt)}
              </p>
            </div>
            <div className="mt-2">
              <RatingStars rating={review.rating} />
            </div>
            <p className="mt-3 text-pretty wrap-anywhere">{review.comment}</p>
            {review.removalReason === null ? (
              <div className="mt-4 flex gap-2">
                <ReviewButton
                  product={review.product}
                  review={review}
                  size="sm"
                />
                <Button
                  size="sm"
                  variant="ghost"
                  aria-label={`Delete your review of ${review.product.name}`}
                  onPress={() => setDeleting(review)}
                >
                  Delete
                </Button>
              </div>
            ) : (
              <p className="mt-4 rounded-lg bg-default px-4 py-3 text-sm">
                <strong>Removed by PixelMart.</strong> {review.removalReason}
              </p>
            )}
          </li>
        ))}
      </ul>

      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between gap-4">
          <p aria-live="polite" className="text-sm text-muted">
            Page {page} of {totalPages}
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              isDisabled={page <= 1}
              onPress={() => setPage(page - 1)}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              isDisabled={page >= totalPages}
              onPress={() => setPage(page + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {deleting && (
        <DeleteReviewDialog
          review={deleting}
          onClose={() => setDeleting(undefined)}
          onDeleted={() => {
            // Deleting the only review on a page would leave it empty.
            if (items.length === 1 && page > 1) setPage(page - 1);
          }}
        />
      )}
    </>
  );
}

type DeleteReviewDialogProps = {
  review: MyReview;
  onClose: () => void;
  onDeleted: () => void;
};

function DeleteReviewDialog({
  review,
  onClose,
  onDeleted,
}: DeleteReviewDialogProps) {
  const queryClient = useQueryClient();
  const remove = useMutation({
    mutationFn: () => api(`/reviews/${review.id}`, { method: "DELETE" }),
    onSuccess: () => {
      toast.success("Your review was deleted");
      onDeleted();
      onClose();
      return queryClient.invalidateQueries({ queryKey: ["buyer"] });
    },
  });

  return (
    <Dialog title="Delete your review?" onClose={onClose}>
      {remove.error && <FormMessage message={remove.error.message} />}
      <p className="text-pretty">
        Your review of {review.product.name} will be gone for good. You can
        write a new one later.
      </p>
      <div className="mt-6 flex gap-2">
        <Button
          variant="danger"
          isPending={remove.isPending}
          onPress={() => remove.mutate()}
        >
          Delete review
        </Button>
        <Button variant="outline" onPress={onClose}>
          Keep it
        </Button>
      </div>
    </Dialog>
  );
}
