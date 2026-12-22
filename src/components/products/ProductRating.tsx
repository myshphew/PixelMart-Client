import { Star } from "lucide-react";

type ProductRatingProps = { average: number; count: number };

export function ProductRating({ average, count }: ProductRatingProps) {
  if (count === 0) return <span>No reviews yet</span>;

  return (
    <span className="inline-flex items-center gap-1 tabular-nums">
      <Star aria-hidden className="size-4 fill-sunshine text-sunshine" />
      <span className="sr-only">Rated</span>
      <span className="font-semibold text-foreground">
        {average.toFixed(1)}
      </span>
      <span className="sr-only">out of 5, from {count} reviews</span>
      <span aria-hidden>({count})</span>
    </span>
  );
}
