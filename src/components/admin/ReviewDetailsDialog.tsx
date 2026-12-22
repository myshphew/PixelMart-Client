"use client";

import { toast } from "@heroui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FormMessage } from "@/components/auth/FormMessage";
import { RatingStars } from "@/components/reviews/RatingStars";
import { Dialog } from "@/components/ui/Dialog";
import { api } from "@/lib/api";
import { formatLocalDate } from "@/lib/format";
import type { AdminReviewRow } from "@/types/review";
import { Facts } from "./DetailsDialog";
import { ReasonForm } from "./ReasonForm";

type ReviewDetailsDialogProps = {
  review: AdminReviewRow;
  onClose: () => void;
};

export function ReviewDetailsDialog({
  review,
  onClose,
}: ReviewDetailsDialogProps) {
  const queryClient = useQueryClient();
  const remove = useMutation({
    mutationFn: (reason: string) =>
      api(`/reviews/${review.id}/moderate`, {
        method: "DELETE",
        body: { reason },
      }),
    onSuccess: async () => {
      toast.success("The review was removed");
      onClose();
      await queryClient.invalidateQueries({ queryKey: ["admin"] });
    },
  });

  return (
    <Dialog title={review.productName} onClose={onClose}>
      <RatingStars rating={review.rating} />
      <p className="mt-3 mb-6 whitespace-pre-line wrap-anywhere">
        {review.comment}
      </p>
      <Facts
        facts={[
          ["Reviewer", review.reviewer.name],
          ["Email", review.reviewer.email],
          ["Written", formatLocalDate(review.createdAt)],
          ["Reason for removal", review.removalReason],
        ]}
      />

      {review.removalReason === null && (
        <div className="mt-6 space-y-4 border-t border-border pt-5">
          {remove.error && <FormMessage message={remove.error.message} />}
          <p className="text-sm text-pretty text-muted">
            Removing it hides it from the shop and takes it out of the
            product’s rating. The writer sees your reason. This can’t be undone.
          </p>
          <ReasonForm
            label="Reason for removal"
            submitLabel="Remove review"
            isDisabled={remove.isPending}
            onSubmit={(reason) => remove.mutate(reason)}
          />
        </div>
      )}
    </Dialog>
  );
}
