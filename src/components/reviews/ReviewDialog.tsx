"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button, toast } from "@heroui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { FormMessage } from "@/components/auth/FormMessage";
import { Dialog } from "@/components/ui/Dialog";
import { FormField } from "@/components/ui/FormField";
import { api } from "@/lib/api";
import { reviewSchema, type ReviewValues } from "@/lib/review-schema";
import type { OwnReview } from "@/types/review";
import { RatingInput } from "./RatingInput";

type ReviewDialogProps = {
  product: { id: string; name: string };
  /** The review to change. Leave out to write a new one. */
  review?: OwnReview | null;
  onClose: () => void;
};

export function ReviewDialog({ product, review, onClose }: ReviewDialogProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { control, handleSubmit } = useForm<ReviewValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: review?.rating ?? 0,
      comment: review?.comment ?? "",
    },
  });

  const save = useMutation({
    mutationFn: (values: ReviewValues) =>
      review
        ? api(`/reviews/${review.id}`, { method: "PATCH", body: values })
        : api("/reviews", {
            method: "POST",
            body: { ...values, productId: product.id },
          }),
    onSuccess: () => {
      toast.success(review ? "Your review was updated" : "Your review is live");
      onClose();
      // The product page shows its reviews from the server.
      router.refresh();
      return queryClient.invalidateQueries({ queryKey: ["buyer"] });
    },
  });

  return (
    <Dialog
      title={review ? "Edit your review" : "Write a review"}
      onClose={onClose}
    >
      <p className="text-muted">{product.name}</p>
      <form
        noValidate
        onSubmit={handleSubmit((values) => save.mutate(values))}
        className="mt-5 space-y-5"
      >
        {save.error && <FormMessage message={save.error.message} />}
        <RatingInput control={control} />
        <FormField
          control={control}
          name="comment"
          label="Your review"
          placeholder="What did you use it for, and how did it go?"
          isMultiline
        />
        <p className="text-sm text-muted">Your name is shown with your review.</p>
        <Button type="submit" fullWidth isPending={save.isPending}>
          {review ? "Save changes" : "Post review"}
        </Button>
      </form>
    </Dialog>
  );
}
