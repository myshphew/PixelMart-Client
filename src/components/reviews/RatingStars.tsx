import { Star } from "lucide-react";

export function RatingStars({ rating }: { rating: number }) {
  return (
    <div role="img" aria-label={`${rating} out of 5 stars`} className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((value) => (
        <Star
          key={value}
          aria-hidden
          className={`size-5 ${
            value <= rating
              ? "fill-sunshine text-sunshine"
              : "fill-default text-foreground/50 dark:text-foreground/40"
          }`}
        />
      ))}
    </div>
  );
}
