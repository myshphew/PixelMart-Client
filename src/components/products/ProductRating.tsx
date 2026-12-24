import { Star } from "lucide-react";

type ProductRatingProps = {
  average: number;
  count: number;
  /** For small images: a smaller star, and the count only for screen readers. */
  isCompact?: boolean;
};

export function ProductRating({
  average,
  count,
  isCompact = false,
}: ProductRatingProps) {
  if (count === 0) return <span>No reviews yet</span>;

  return (
    <span className="inline-flex items-center gap-1 tabular-nums">
      <Star
        aria-hidden
        className={`fill-sunshine text-sunshine ${isCompact ? "size-3" : "size-4"}`}
      />
      <span className="sr-only">Rated</span>
      <span className="font-semibold text-foreground">
        {average.toFixed(1)}
      </span>
      <span className="sr-only">out of 5, from {count} reviews</span>
      {!isCompact && <span aria-hidden>({count})</span>}
    </span>
  );
}
