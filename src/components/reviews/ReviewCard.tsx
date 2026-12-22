import Link from "next/link";
import type { ReviewSummary } from "@/types/review";
import { RatingStars } from "./RatingStars";

export function ReviewCard({ review }: { review: ReviewSummary }) {
  return (
    <figure className="flex h-full flex-col rounded-xl bg-surface p-6 shadow-surface sm:p-8">
      <RatingStars rating={review.rating} />
      <blockquote className="mt-4 text-lg leading-relaxed text-pretty">
        <p>{review.comment}</p>
      </blockquote>
      <figcaption className="mt-auto pt-6 text-sm">
        <span className="font-semibold">{review.reviewerName}</span>
        <span className="block text-muted">
          bought{" "}
          <Link
            href={`/products/${review.product.id}`}
            className="rounded-sm underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-current focus-visible:outline-2 focus-visible:outline-focus"
          >
            {review.product.name}
          </Link>
        </span>
      </figcaption>
    </figure>
  );
}
