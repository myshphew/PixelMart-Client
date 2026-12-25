"use client";

import { Button, Skeleton, toast } from "@heroui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import { FormMessage } from "@/components/auth/FormMessage";
import { PageControls } from "@/components/dashboard/PageControls";
import { cardCornerClass, cardListClass } from "@/components/dashboard/styles";
import { RowPicture } from "@/components/products/RowPicture";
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
    if (!error) return <Skeleton className={`h-60 ${cardCornerClass}`} />;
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

  const { items, page } = data;

  return (
    <>
      <ul className={`divide-y divide-border ${cardListClass}`}>
        {items.map((review) => (
          <li
            key={review.id}
            className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 py-5 md:grid-cols-[auto_1fr_auto]"
          >
            <RowPicture isLarge src={review.product.thumbnail} />
            <div>
              <p className="leading-snug font-semibold wrap-anywhere">
                {review.product.name}
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                <RatingStars rating={review.rating} />
                <p className="text-sm text-muted">
                  {formatLocalDate(review.createdAt)}
                </p>
              </div>
            </div>
            <div className="col-span-2 max-w-prose md:col-start-2">
              <p className="text-pretty whitespace-pre-line wrap-anywhere">
                {review.comment}
              </p>
              {review.removalReason !== null && (
                <p className="mt-3 rounded-xl bg-default px-4 py-3 text-sm">
                  <strong>Removed by PixelMart.</strong> {review.removalReason}
                </p>
              )}
            </div>
            {review.removalReason === null && (
              <div className="flex gap-2 max-md:col-span-2 max-md:mt-1 md:col-start-3 md:row-start-1">
                <ReviewButton
                  product={review.product}
                  review={review}
                  className="max-sm:flex-1"
                />
                <Button
                  isIconOnly
                  variant="ghost"
                  className="text-danger"
                  aria-label={`Delete your review of ${review.product.name}`}
                  onPress={() => setDeleting(review)}
                >
                  <Trash2 aria-hidden />
                </Button>
              </div>
            )}
          </li>
        ))}
      </ul>

      <PageControls data={data} onPageChange={setPage} />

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
