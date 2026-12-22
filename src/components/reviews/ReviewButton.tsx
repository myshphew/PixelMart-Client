"use client";

import { Button } from "@heroui/react";
import { useState, type ComponentProps } from "react";
import type { OwnReview } from "@/types/review";
import { ReviewDialog } from "./ReviewDialog";

type ReviewButtonProps = {
  product: { id: string; name: string };
  review?: OwnReview | null;
} & Pick<
  ComponentProps<typeof Button>,
  "size" | "fullWidth" | "className" | "variant"
>;

/** Opens the form for a new review, or for changing the one they wrote. */
export function ReviewButton({
  product,
  review,
  variant = "outline",
  ...buttonProps
}: ReviewButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const label = review ? "Edit review" : "Write a review";

  return (
    <>
      <Button
        {...buttonProps}
        variant={variant}
        aria-label={`${label}: ${product.name}`}
        onPress={() => setIsOpen(true)}
      >
        {label}
      </Button>
      {isOpen && (
        <ReviewDialog
          product={product}
          review={review}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
